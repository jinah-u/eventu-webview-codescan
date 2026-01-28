import { YellowChip } from 'pages/promotion/component/Chips/PromotionChips';
import * as S from './index.style';
import BlackBtn from 'pages/promotion/component/Buttons/BlackBtn';
import usePromotionQuery from 'queries/usePromotionQuery';
import { EventUTypography } from 'components';
import couponSrc from 'assets/images/pages/promotion/memberInvite/ic_coupon.png';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import usePromotionModal from '../hook/usePromoModal';
import { PostMessageService } from 'services';
import eventUQueryClient from 'queries/eventUQueryClient';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';
import { PromotionInfoResponse } from 'types/marketingPromotion';
import { useModal, usePostMessage } from 'hooks';
import { EVENT1_PROMO_ID, PROMO_ID } from '../constant';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import usePromoSse from 'pages/promotion/component/hooks/usePromoSse';
import GiftCard from 'pages/promotion/component/Cards/GiftCard';
import { parserUtils } from 'utils';
import dayjs from 'dayjs';
import { snackbarStore } from 'stores';
import GiftCardCover from 'pages/promotion/component/Cards/GiftCardCover';

interface Event1Props {
  promotionInfo: PromotionInfoResponse;
  isLogin: boolean;
  isApplicationPeriod: boolean;
  onClickShare: () => void;
}

const Event1 = ({ promotionInfo, isLogin, isApplicationPeriod, onClickShare }: Event1Props) => {
  const msgService = new PostMessageService();
  const { openMarketingAgree } = useModal(msgService);
  const { useGetTicketList, useGetApplicationList, useApplyPromotion } =
    usePromotionQuery(EVENT1_PROMO_ID);
  const { mutateAsync: applyPromotion, isPending: isApplicationPending } = useApplyPromotion();
  const unusedTicket = useGetTicketList({ enabled: isLogin, containUsedTicket: false });
  const unusedTicketsCount = unusedTicket.data?.result?.pagination?.total || 0;
  const application = useGetApplicationList(isLogin);
  const applicationsCount = application.data?.result?.pagination?.total || 0;
  const navigate = useCustomNavigate();
  const openToSnackbar = snackbarStore(state => state.openToSnackbar);
  const postMessage = usePostMessage(msgService);
  const { openEvent1NoTicket, openEvent1ConfirmApply, openEvent1Winner, openEvent1NotWinner } =
    usePromotionModal(msgService);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isMarketingAgreed = checkSession.data?.data?.result?.marketingSettingYn === 'Y';
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const { activeInventory, isLoading: isInventoryLoading } = usePromoSse(EVENT1_PROMO_ID);

  /*마케팅 푸시 알림 여부 확인, 응모*/
  const handleClickApply = async () => {
    logAnalyticsEvent({
      eventName: 'click_participate_promotion',
      params: { promotion_id: PROMO_ID, cta_text: '응모하기' },
    });

    if (!isLogin) {
      return navigate('/loginBridge');
    }

    let result = 'pressConfirm';

    /*마케팅 푸시 알림 미동의 회원*/
    if (!isMarketingAgreed) {
      result = await openMarketingAgree();
      if (result === 'pressConfirm') {
        const result = await postMessage.updateMarketingPush('Y');
        if (result.payload.settingYn === 'Y') {
          openToSnackbar(
            `[이벤트U] ${dayjs().format('YYYY-MM-DD')}\n마케팅 정보 수신 동의가 처리되었습니다.`,
          );
          eventUQueryClient.invalidateQueries({
            queryKey: ['auth', 'checkSessionWithoutIntercept'],
          });
        }
      }
    }

    if (result === 'pressConfirm') {
      if (isApplicationPending) {
        return;
      }
      if (unusedTicketsCount < 1) {
        const isConfirm = await openEvent1NoTicket();
        isConfirm && setTimeout(onClickShare, 300);
        return;
      }

      const modalResult = await openEvent1ConfirmApply(
        parserUtils.addHyphen(checkSession.data?.data?.result?.phoneNum),
      );
      // 연락처 변경
      if (modalResult === 'pressCancel') {
        return navigate('/mypage/setting/phone');
      }
      // 진행
      else if (modalResult === 'pressConfirm') {
        const { code, result } = await applyPromotion(activeInventory.inventoryId);
        if (code === '000000') {
          eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });

          logAnalyticsEvent({
            eventName: 'complete_participate_promotion',
            params: { promotion_id: EVENT1_PROMO_ID },
          });
          // 당첨 성공
          if (result.isWin) {
            await openEvent1Winner();
          }
          // 당첨 실패
          else {
            const isConfirm = await openEvent1NotWinner();
            isConfirm && setTimeout(onClickShare, 300);
          }
        }
      }
    }
  };

  const renderUnusedTickets = () => {
    if (!isApplicationPeriod) {
      return (
        <EventUTypography typographyKey="body1B" colorKey="brand50">
          - 장
        </EventUTypography>
      );
    }
    if (!isLogin) {
      return (
        <EventUTypography typographyKey="body1B" colorKey="brand50">
          0 장
        </EventUTypography>
      );
    }
    return (
      <EventUTypography typographyKey="body1B" colorKey="brand50">
        {unusedTicketsCount.toLocaleString()} 장
      </EventUTypography>
    );
  };

  const renderApplications = () => {
    if (!isApplicationPeriod) {
      return (
        <EventUTypography typographyKey="body3M" colorKey="black100">
          - 장
        </EventUTypography>
      );
    }
    if (!isLogin) {
      return (
        <EventUTypography typographyKey="body3M" colorKey="black100">
          0 장
        </EventUTypography>
      );
    }
    return (
      <EventUTypography typographyKey="body3M" colorKey="black100">
        {applicationsCount.toLocaleString()} 장
      </EventUTypography>
    );
  };

  const getCoverContent = () => {
    if (!isApplicationPeriod) {
      return (
        <>
          이벤트가 종료되었어요
          <EventUTypography typographyKey="body3M" colorKey="white">
            다음 이벤트를 기대해주세요!
          </EventUTypography>
        </>
      );
    }
    if (isInventoryLoading) {
      return null;
    }
    if (!activeInventory || activeInventory.quantity <= 0) {
      return (
        <>
          모든 경품이 소진됐어요 🥲
          <EventUTypography typographyKey="body3M" colorKey="white">
            새로운 경품을 기대해주세요!
          </EventUTypography>
        </>
      );
    }
    if (!application.isLoading && applicationsCount >= promotionInfo.maxApplicationCountPerMember) {
      return (
        <>
          경품 수령 한도에 도달했어요
          <EventUTypography typographyKey="body3M" colorKey="white">
            다음 이벤트를 기대해주세요!
          </EventUTypography>
        </>
      );
    }

    return null;
  };

  const coverContent = getCoverContent();

  return (
    <S.Container>
      <div style={{ textAlign: 'center' }}>
        <div style={{ marginBottom: 14 }}>
          <YellowChip>EVENT 1</YellowChip>
        </div>
        <S.Title>
          추천코드 입력하면
          <br />
          친구도, 나도 <S.YellowUnderline>1만원 응모권</S.YellowUnderline>
        </S.Title>
      </div>
      <S.Card>
        <GiftCard
          imageSrc={activeInventory?.imageFileUrl}
          rightTop={`${(activeInventory?.winningCount || 0).toLocaleString()}명 당첨!`}
          leftBottom={`${(activeInventory?.quantity || 0).toLocaleString()}개 남음`}
        />
        <S.GiftText>{activeInventory?.nm}</S.GiftText>
        <BlackBtn onClick={handleClickApply} disabled={!!coverContent}>
          응모하기
        </BlackBtn>
        {coverContent && <GiftCardCover>{coverContent}</GiftCardCover>}
      </S.Card>
      <div>
        <S.StatTop>
          <S.StatTopTitle>
            <S.CouponIcon src={couponSrc} /> 보유한 응모권
          </S.StatTopTitle>
          {renderUnusedTickets()}
        </S.StatTop>
        <S.StatBottom>
          <S.StatBottomTitle>나의 응모 현황</S.StatBottomTitle>
          {renderApplications()}
        </S.StatBottom>
      </div>
      <div style={{ padding: '0 20px', textAlign: 'center' }}>
        <S.Note>
          {`※ 당첨 시 '설정' > '계정관리' > '휴대폰 번호'에 등록된 연락처로 MMS(문자 메시지)를 통해 경품을 보내드립니다.`}
        </S.Note>
      </div>
    </S.Container>
  );
};

export default Event1;
