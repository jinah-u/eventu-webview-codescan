import { List, ListItem, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { ReactComponent as PointIcon } from 'assets/icons/drawing_point.svg';
import giftImg from 'assets/images/pages/gift2.png';
import dayjs from 'dayjs';
import { ExplainFooter, PointCard } from 'components';
import { useCallback, useEffect, useState } from 'react';
import {
  useApplyDrawing,
  useDrawingCheckStock,
  useGetDrawing,
  useGetDrawingWiningUnconfirmed,
} from 'queries/useDrawingQuery';
import usePointQuery from 'queries/usePointQuery';
import { Drawing as DrawingType, Modal } from 'types';
import { PostMessageService } from 'services';
import { useModal, usePostMessage } from 'hooks';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { snackbarStore } from 'stores';
import { onlineManager } from '@tanstack/react-query';
import useMissionQuery from '../../../queries/useMissionQuery';
import LoadingSpinner from 'assets/lotties/LoadingSpinner';
import drawingEllipse from 'assets/images/pages/drawing_ellipse.png';

const Container = styled('div')`
  background-color: ${eventUColor.black2};
  display: flex;
  flex-flow: column;
  padding: 20px;
`;

const MyPointWrapper = styled('div')`
  width: 100%;
  display: flex;
  flex-flow: row nowrap;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  border-radius: 16px;
  background-color: #fff;
  box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
  margin: 20px 0 20px;
`;

const MyPointLabel = styled('span')`
  color: ${eventUColor.black50};
  font-family: 'Noto Sans KR';
  font-size: 14px;
  font-style: normal;
  font-weight: 500;
  line-height: 24px; /* 171.429% */
`;

const MyPointCnt = styled('span')`
  color: ${eventUColor.black100};
  font-family: Roboto;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;

const ExplainContainer = styled('div')`
  display: flex;
  width: 100%;
  padding: 12px;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  border-radius: 12px;
  background-color: #f0f0f0;
  margin-bottom: 4px;
`;

const ExplainBox = styled('div')`
  display: flex;
  align-items: center;
  gap: 4px;
  align-self: stretch;
`;

const EllipseImg = styled('img')`
  width: 3px;
  height: 3px;
  aspect-ratio: 1/1;
`;

const ExplainText = styled('div')`
  color: ${eventUColor.black80};
  font-family: 'Noto Sans KR';
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 18px;
  text-align: center;
`;

const SubTitle = styled('span')`
  color: ${eventUColor.black90};
  font-family: 'Noto Sans KR';
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 25px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
`;

const PointItem = styled(ListItem)`
  padding-left: 0;
  padding-right: 0;
`;

const LoadingWrapper = styled('div')`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10001;
  touch-action: none; // 터치 이벤트 막기
  overflow: hidden; // 스크롤 막기
`;

const LoadingContainer = styled('div')`
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Drawing = () => {
  const postMessageService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(postMessageService);
  const { openToSnackbar } = snackbarStore();
  const { openAlert, openConfirm } = useModal(postMessageService);
  const navigate = useCustomNavigate();
  const { useGetInformationOfMission } = useMissionQuery();
  const { useGetCurrentHavePoint } = usePointQuery();
  const { data: drawingList, refetch: refetchGetDrawing } = useGetDrawing();
  const { data: isUnconfirmed } = useGetDrawingWiningUnconfirmed();
  const { refetch: refetchMissionList } = useGetInformationOfMission(dayjs().unix());
  const { data: myPoint, refetch: refetchHavePoint } = useGetCurrentHavePoint();
  const apply = useApplyDrawing();
  const checkStock = useDrawingCheckStock();
  const [isApplying, setIsApplying] = useState(false);

  const handlePointPopup = async (title: string, description: string) => {
    const confirmProperty: Modal.AlertModalData = {
      title: [{ content: title }],
      description: [{ content: description }],
      btns: [
        { title: '나중에', btnType: 'primaryOutline' },
        { title: '포인트 적립', btnType: 'primaryFilled' },
      ],
    };

    refetchMissionList().then(async value => {
      const { todayOfMission, todayOfMission2X } = value.data.result;
      /*오늘의 미션 포인트 수령 여부*/
      const _isMissionComplete: boolean =
        todayOfMission.rewardReceived || todayOfMission2X.rewardReceived;

      let confirm: boolean;
      postMessageService.isWebView
        ? (confirm = (await openConfirm(confirmProperty)) === 'pressConfirm')
        : (confirm = window.confirm(title));
      /*오늘의 미션 완료 여부 페이지 이동=> Y: 혜택, N:오늘의 미션*/
      if (confirm) window.open(_isMissionComplete ? '/benefit' : '/benefit/today-of-mission');
      else return;
    });
  };

  const applyCompleteListener = useCallback((e: Event) => {
    if (e.type === 'open-point-card-complete') {
      const applyMinimumPoint = 50;
      refetchHavePoint().then(({ data: _p }) => {
        if (_p.result.point < applyMinimumPoint) {
          return handlePointPopup('잔여 포인트가 얼마 남지 않았어요', '포인트 적립하러 가볼까요?');
        }
      });
    }
  }, []);

  const applyDrawing = (drawingId: number, quantity: number) => {
    const _messageType = 'open-point-card-complete';
    window.eventTarget.removeEventListener(_messageType, applyCompleteListener);

    if (!onlineManager.isOnline()) return;

    setIsApplying(true); // 로딩 시작
    postMessageService.postMessage({ type: 'page-block', payload: {} });

    apply
      .mutateAsync({ drawingId: drawingId, applyQuantity: quantity })
      .then(response => {
        if (response.code === '000000') {
          postMessageService.postMessage({ type: _messageType, payload: {} });
          logAnalyticsEvent({
            eventName: 'complete_exchange_gift',
            params: { gift_id: drawingId },
          });

          window.eventTarget.addEventListener(_messageType, applyCompleteListener, { once: true });
        } else {
          if (response.messages.join('\n') === 'Internal Server Error') {
            openToSnackbar('잠시 후 다시 시도해 주세요.');
            return;
          }
          openToSnackbar(response.messages.join('\n'));
        }
      })
      .catch(error => {
        console.error('apply drawing failed:', error);
        openToSnackbar('잠시 후 다시 시도해 주세요.');
      })
      .finally(() => {
        refetchHavePoint();
        refetchGetDrawing();
        postMessageService.postMessage({ type: 'page-unblock', payload: {} });
        setIsApplying(false); // 로딩 종료
      });
  };

  // 항상 같은 참조
  const applyListener = useCallback((e: Event) => {
    const event = e as CustomEvent<{ drawingId: number; quantity: number }>;
    const drawingId = event.detail.drawingId;
    const quantity = event.detail.quantity;

    applyDrawing(drawingId, quantity);
  }, []);

  const openPointBottomSheet = async (item: DrawingType.Response) => {
    window.eventTarget.removeEventListener('open-point-card', applyListener);

    if (!onlineManager.isOnline()) return;

    // 수량 확인
    const checkStockResponse = await checkStock.mutateAsync({
      drawingId: item.drawingId,
      applyQuantity: 1,
    });

    if (checkStockResponse.code !== '000000') {
      openToSnackbar(checkStockResponse.messages.join('\n'));
      return;
    }

    /*응모 포인트 부족 Confirm*/
    if (item.applyPoint > myPoint.result.point) {
      return handlePointPopup('응모 가능한 포인트가 부족해요!', '포인트 적립하러 가볼까요?');
    }
    if (item.applyLimitQuantity <= item.totalApplyQuantity) {
      openToSnackbar('지금은 응모가 불가해요');
      return;
    }

    postMessageService.postMessage({
      type: 'open-point-card',
      payload: { drawingId: item.drawingId },
    });

    window.eventTarget.addEventListener('open-point-card', applyListener, { once: true });
  };

  //firebase analytics 행운경품 페이지 도달시
  useEffect(() => {
    logAnalyticsEvent({ eventName: 'view_luckygift_page' });
  }, []);

  useEffect(() => {
    setTimeout(() => {
      (async () => {
        if (isUnconfirmed) {
          if (postMessageService.isWebView) {
            await openAlert({
              title: [{ content: '행운경품 당첨!' }],
              description: [
                { content: '행운경품 당첨 소식이 있습니다.\n' + '어떤 경품인지 확인해볼까요?' },
              ],
              btns: [{ title: '확인', btnType: 'primaryFilled' }],
            });
          } else alert('행운경품 당첨!');

          navigate('/benefit/drawing/winning');
        }
      })();
    }, 200);
  }, [isUnconfirmed]);

  useEffect(() => {
    const MAX_DELAY_MS = 2_147_483_647;
    const SAFE_DELAY_MS = MAX_DELAY_MS - 10_000;

    let timeoutId: ReturnType<typeof setTimeout>;
    if (drawingList?.result.pagination.total > 0) {
      const item = drawingList?.result.list.reduce((minItem, currentItem) => {
        return currentItem.endDtm < minItem.endDtm ? currentItem : minItem;
      });

      const remainTime = dayjs.unix(item.endDtm).diff(dayjs(), 'second');
      const delay = Math.min((remainTime + 2) * 1000, SAFE_DELAY_MS);

      if (remainTime > 0) {
        timeoutId = setTimeout(() => {
          window.location.reload();
        }, delay);
      }
    }

    return () => {
      timeoutId && clearTimeout(timeoutId);
    };
  }, [drawingList?.result]);

  useEffect(() => {
    if (isApplying) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isApplying]);

  return (
    <>
      <Container>
        <SubTitle>
          <span>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              적립한 포인트로 <PointIcon />
            </div>
            <div>원하는 경품을 응모해보세요!</div>
          </span>
          <span>
            <img src={giftImg} alt="경품 이미지" style={{ height: '54px' }} />
          </span>
        </SubTitle>
        <MyPointWrapper>
          <MyPointLabel>보유포인트</MyPointLabel>
          <MyPointCnt>{(myPoint?.result.point || 0).toLocaleString()}p</MyPointCnt>
        </MyPointWrapper>
        <ExplainContainer>
          <ExplainBox>
            <EllipseImg src={drawingEllipse} />
            <ExplainText>당첨 시 응모기간 종료 후 3일 내 발송돼요</ExplainText>
          </ExplainBox>
          <ExplainBox>
            <EllipseImg src={drawingEllipse} />
            <ExplainText>상품별로 당첨 조건(응모형/교환형)이 다를 수 있어요</ExplainText>
          </ExplainBox>
        </ExplainContainer>
        <List>
          {drawingList?.result.list.map(item => (
            <PointItem key={item.drawingId}>
              <PointCard
                key={item.drawingId}
                title={item.drawingNm}
                nesesaryPoint={item.applyPoint}
                numberOfApplied={item.totalApplyQuantity}
                numberOfWinners={item.quantity}
                endDt={dayjs(item.endDtm * 1000)}
                image={item.imgUrl}
                description={item.drawingNm}
                is100Winning={item.drawingTypeCd === '402002'}
                onClick={() => openPointBottomSheet(item)}
              />
            </PointItem>
          ))}
        </List>
      </Container>
      <Container>
        <ExplainFooter
          title="당첨 경품(쿠폰) 유의사항"
          contents={[
            <>
              물품형 교환권을 기재된 상품이 아닌 타 상품으로 교환 시, 쿠폰 가격 이상의 타 상품으로
              교환이 가능하지만, 초과 금액은 본인이 추가 지불해야 합니다.
            </>,
            <>포인트 적립 및 제휴카드 할인 등은 교환처 정책에 의거합니다.</>,
            <>본 쿠폰은 유효기간 연장 및 환불이 불가합니다.</>,
          ]}
        />
        <ExplainFooter
          title="포인트 행운경품 유의사항"
          contents={[
            <>
              포인트를 소모하여 경품 추첨에 응모하는 포인트 행운경품 이벤트는 이벤트U 회원이라면
              모두가 참여 가능한 이벤트입니다.
            </>,
            <>
              포인트 행운경품 이벤트는 제시된 포인트를 소모하여 중복 참여가 가능하나, 각 회차별 1인
              1회만 당첨 가능합니다. 회차별 최대 응모 가능 횟수는 경품 상세 페이지에 안내된 기준을
              따릅니다.
            </>,
            <>100% 당첨 응모는 준비된 수량 소진 시 응모가 불가합니다.</>,
            <>
              당첨된 경품(쿠폰)은 당첨일 기준 7일 이내 문자메세지(MMS)로 발송되며, 개인 사유로 분실
              혹은 삭제 시 재발송 되지 않습니다.
            </>,
            <>당첨자 선정은 추첨 방식으로 공정히 진행됩니다.</>,
            <>
              추첨 및 당첨자 안내는 마감일 기준 7일 이내에 당첨이력 조회 페이지를 통해 확인
              가능하며, 미당첨일 시 당첨이력 조회 페이지에 노출되지 않습니다.
            </>,
            <>
              당첨 상품이 5만 원을 초과하는 경우, 제세공과금(22%)은 당첨자 본인이 부담합니다.
              <br />- 미성년자 당첨의 경우 법정 대리인 명의로만 제세공과금 납부가 가능합니다
            </>,
            <>
              제세공과금 납부 및 상품수령 관련 안내를 위해 응모 시 기입된 휴대폰 정보로
              연락드립니다.
            </>,
            <>휴대폰 정보 오입력 시 상품은 재발송되지 않습니다.</>,
            <>
              상품의 상세 옵션은 공급사 혹은 당사의 사정으로 인해 별도의 고지 없이 변동될 수 있으며,
              공급사 사정에 따른 상품 변경 또는 배송 지연 시 교환 및 환불이 불가합니다.
            </>,
            <>
              당사의 사정에 따라 별도의 고지 없이 조기종료 혹은 내용의 변경이 발생할 수 있습니다.
            </>,
          ]}
        />
      </Container>
      {isApplying && (
        <LoadingWrapper
          onTouchMove={e => e.preventDefault()} // 모바일 터치 드래그 막기
          onMouseMove={e => e.preventDefault()} // 데스크톱 드래그 막기
        >
          {' '}
          <LoadingContainer>
            <LoadingSpinner />
          </LoadingContainer>
        </LoadingWrapper>
      )}
    </>
  );
};

export default Drawing;
