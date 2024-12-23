import { Container, styled } from '@mui/material';
import { ExplainFooter } from 'components';
import {} from 'queries/useMonthlyEventQuery';
import { useModal, usePostMessage } from 'hooks';
import mainImage from 'assets/images/promotion/ipad/main.png';
import detailImage from 'assets/images/promotion/ipad/detail.png';
import { ArrowIcon } from 'assets/icons/ArrowIcon';
import usePromotionQuery from 'queries/usePromotionQuery';
import { useCheckSession, useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import { useEffect, useState } from 'react';
import { PostMessageService } from 'services';

const EventContainer = styled('div')({
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
});

const EventImage = styled('img')({
  display: 'block',
  maxWidth: '100%',
  width: '100%',
});

const ApplyButton = styled('button')<{ isApplied: boolean }>(({ isApplied }) => ({
  position: 'absolute',
  top: '85%',
  left: '7%',
  right: '7%',
  width: '86%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 6,
  borderRadius: '100px',
  padding: '16px 50px',
  minHeight: '50px',
  border: 'none',
  color: '#FFF',
  ...(isApplied === true
    ? {
        background: '#808080',
      }
    : {
        background:
          'linear-gradient(180deg, rgba(126, 26, 196, 0.90) 0%, rgba(73, 16, 143, 0.90) 86%), #FFF',
        '&:active': {
          background: 'var(--local-colors-brand-90, #3D0871)',
        },
      }),
}));

const ApplyButtonText = styled('p')({
  position: 'absolute',
  left: '50%',
  transform: 'translateX(-50%)',
  fontSize: 'clamp(1rem, 2.3vw, 1.5rem)',
  fontWeight: 900,
});

const ArrowIconContainer = styled('div')({
  marginLeft: 'auto',
});

const TextContainer = styled('div')`
  padding: 20px 20px 100px 20px;
`;

const IpadPromotion = () => {
  const service = new PostMessageService();
  const postMessage = usePostMessage(service);
  const { openConfirm } = useModal(service);

  const isApplyStatus = usePromotionQuery.useCheckAppliedQuery('202401');
  const [isApplied, setIsApplied] = useState<boolean>(isApplyStatus.data?.applyYn === 'Y'); //응모 여부
  const applyMutation = usePromotionQuery.useApplyQuery('202401');

  const initialCheckSession = useCheckSessionWithoutIntercept(true); //페이지 진입 시 세션 체크
  const checkSession = useCheckSession(false);

  const [allChecked, setAllChecked] = useState<boolean>(false); //앱 푸시 체크 여부

  const handleClickApplyPromotion = async () => {
    const initialData = initialCheckSession;
    const session = await checkSession.refetch();

    if (!initialData.data) return;

    //로그인 완료
    if (session.data) {
      //마케팅 푸시 알림 상태 'N'인 경우
      if (session.data.result.marketingYn === 'N') {
        let confirm = false;
        if (service.isWebView) {
          confirm =
            (await openConfirm({
              title: [],
              description: [
                {
                  content: '이벤트 응모를 위해',
                  fontSize: '18px',
                  fontFamily: 'Noto Sans KR',
                  fontWeight: '700',
                },
                {
                  content: '마케팅 푸시 알림을 설정해주세요.',
                  fontSize: '18px',
                  fontFamily: 'Noto Sans KR',
                  fontWeight: '700',
                  color: '#954CE4',
                  linkUri: '/mypage/setting/terms/302004',
                  textDecoration: 'underline',
                },
              ],
              btns: [{ title: '설정 후 응모하기', btnType: 'primaryFilled' }],
            })) === 'pressConfirm';
        } else {
          confirm = window.confirm('이벤트 응모를 위해\n마케팅 푸시 알림을 설정해주세요.');
        }

        if (confirm) {
          //마케팅 푸시 알림 상태 업데이트 요청
          postMessage.updateMarketingPush('Y');
        } else return;
      }

      //앱 푸시 알림 상태 체크 요청
      const servicePushResult = await postMessage.checkServicePush();
      if (servicePushResult.payload.status === 'N') {
        let confirm = false;
        if (service.isWebView) {
          confirm =
            (await openConfirm({
              title: [],
              description: [
                {
                  content: '당첨자 안내를 위해\n푸시 설정이 필요해요.',
                  fontSize: '18px',
                  fontFamily: 'Noto Sans KR',
                  fontWeight: '700',
                },
              ],
              btns: [{ title: '앱 푸시 알림켜기', btnType: 'primaryFilled' }],
            })) === 'pressConfirm';
        } else {
          confirm = window.confirm('당첨자 안내를 위해\n푸시 설정이 필요해요.');
        }

        if (confirm) {
          //앱 푸시 알림 상태 업데이트 요청
          postMessage.updateServicePush('Y');
        } else return;
      }

      setAllChecked(true);

      //기기 알림 상태 체크 요청
      const permissionResult = await postMessage.checkPermission({ group: 'notification' });
      if (permissionResult.payload.status === 'blocked') {
        service.postMessage({
          type: 'open-native-setting',
          payload: {},
        });
      } else if (permissionResult.payload.status === 'granted') {
        applyMutation.mutate();
      }
    }
  };

  useEffect(() => {
    const handleVisibilityChange = async () => {
      //알림 유도 설정 화면 닫힌 후 처리
      if (document.visibilityState === 'visible' && allChecked) {
        const res = await postMessage.checkPermission({ group: 'notification' });
        if (res.payload.status === 'granted') {
          applyMutation.mutate();
        }
      }
    };

    if (isApplyStatus.data) {
      setIsApplied(isApplyStatus.data.applyYn === 'Y');
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isApplyStatus.data]);

  return (
    !isApplyStatus.isLoading && (
      <Container fixed>
        <EventContainer>
          <EventImage src={mainImage} alt="프로모션 상세 이미지1" />
          {!isApplied ? (
            <ApplyButton isApplied={false}>
              <ApplyButtonText onClick={handleClickApplyPromotion}>이벤트 응모하기</ApplyButtonText>
              <ArrowIconContainer>
                <ArrowIcon width={20} height={20} />
              </ArrowIconContainer>
            </ApplyButton>
          ) : (
            <ApplyButton isApplied={true} disabled>
              <ApplyButtonText>응모 완료</ApplyButtonText>
            </ApplyButton>
          )}
        </EventContainer>
        <EventImage src={detailImage} alt="프로모션 상세 이미지2" />
        <TextContainer>
          <ExplainFooter
            title="꼭 알아두세요!"
            contents={[
              <>이벤트 기간</>,
              <>2025. 1. 6 ~ 2025. 2. 5</>,
              <>본 이벤트는 이벤트U 회원에 한해 제공됩니다.</>,
              <>
                본 이벤트 혜택은 이벤트 기간 내 이벤트U 앱 설치 후 이벤트 응모하기까지 완료한 분들
                중 랜덤으로 선정됩니다.
              </>,
              <>본 이벤트는 당사의 사정에 의해 별도 공지 없이 변동 혹은 중단될 수 있습니다.</>,
              <>당첨자 발표</>,
              <>2025. 2. 14</>,
              <>
                당첨자는 당첨자 발표일까지 앱 푸시(경품 이벤트 당첨 발표)를 유지한 사람에 한해서
                선정되며 앱 푸시 알림을 통해 발표합니다.
              </>,
              <>사용자 환경 등에 따라 알림이 누락되는 경우 당사는 별도 책임을 지지 않습니다.</>,
              <>
                앱 푸시를 통한 당첨자 알림은 3회 고지되며 최종 고지 후 3일간 당첨자 회신이 없는 경우
                당첨이 취소 될 수 있습니다.
              </>,
              <>선물안내</>,
              <>아이패드 10세대</>,
              <>모델명 : iPad 10.9 Wi‑Fi 64GB</>,
              <>
                5만원 초과 상품 당첨 시 제세공과금 22%가 부여되며 원치 않으실 시 당첨은 포기하실 수
                있습니다. (아이패드 10세대)
              </>,
              <>
                제세공과금 처리를 위하여 위 상품 당첨자에게는 신분증 사본을 요청, 수집하며 거부 시
                당첨이 취소됩니다.
              </>,
              <>경품의 색상 및 디자인은 랜덤으로 발송되며, 선택이 불가합니다.</>,
              <>사정에 따라 유사 경품으로 대체될 수 있습니다.</>,
              <>유의사항</>,
              <>
                당첨자 정보 및 상품 지급 일정은 상품별로 상이하며, 자세한 내용은 공지된 사항을
                확인해 주시기 바랍니다.
              </>,
              <>
                당첨자와 경품 수령자는 동일해야하며, 경품은 다른 경품으로 변경 및 환불, 양도가
                불가합니다.
              </>,
              <>
                당첨자가 개인정보수집 및 서류 제출 거부 혹은 당첨을 거부하거나 부정참여한 경우
                당첨은 취소되며, 재당첨은 진행되지 않습니다.
              </>,
            ]}
          />
        </TextContainer>
      </Container>
    )
  );
};

export default IpadPromotion;
