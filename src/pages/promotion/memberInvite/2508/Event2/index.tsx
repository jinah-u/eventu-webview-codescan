import { RedChip, YellowChip } from 'pages/promotion/component/Chips/PromotionChips';
import * as S from './index.style';
import flagSrc from 'assets/images/pages/promotion/memberInvite/ic_flag.png';
import DottedProgressBar from 'components/progressBar/DottedProgressBar';
import usePromotionQuery from 'queries/usePromotionQuery';
import BlackBtn from 'pages/promotion/component/Buttons/BlackBtn';
import { PromotionInfoResponse } from 'types/marketingPromotion';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { PostMessageService } from 'services';
import usePromotionModal from '../hook/usePromoModal';
import eventUQueryClient from 'queries/eventUQueryClient';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';
import { useModal, usePostMessage } from 'hooks';
import { EVENT2_PROMO_ID, PROMO_ID } from '../constant';
import usePromoSse from 'pages/promotion/component/hooks/usePromoSse';
import GiftCard from 'pages/promotion/component/Cards/GiftCard';
import { EventUTypography } from 'components';
import { useCheckSessionWithoutIntercept } from '../../../../../queries/useMemberQuery';
import dayjs from 'dayjs';
import { snackbarStore } from '../../../../../stores';
import GiftCardCover from 'pages/promotion/component/Cards/GiftCardCover';

interface Event2Props {
  promotionInfo: PromotionInfoResponse;
  isLogin: boolean;
  isApplicationPeriod: boolean;
}
const Event2 = ({ promotionInfo, isLogin, isApplicationPeriod }: Event2Props) => {
  const msgService = new PostMessageService();
  const { openMarketingAgree } = useModal(msgService);
  const { useGetTicketList, useGetApplicationList, useApplyPromotion } =
    usePromotionQuery(EVENT2_PROMO_ID);
  const { openPromotionEnded, openEvent2ApplyInfo, openEvent2ApplySucceed } =
    usePromotionModal(msgService);
  const unusedTicket = useGetTicketList({ enabled: isLogin, containUsedTicket: false });
  const unusedTicketsCount = unusedTicket.data?.result?.pagination?.total || 0;
  const { activeInventory, isLoading: isInventoryLoading } = usePromoSse(EVENT2_PROMO_ID);

  const applications = useGetApplicationList(isLogin);
  const applicationsCount = applications.data?.result?.pagination?.total || 0;
  const { mutateAsync: applyPromotion } = useApplyPromotion();
  const navigate = useCustomNavigate();
  const openToSnackbar = snackbarStore(state => state.openToSnackbar);
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isMarketingAgreed = checkSession.data?.data?.result?.marketingSettingYn === 'Y';
  const postMessage = usePostMessage(msgService);

  /*마케팅 푸시 알림 여부 확인, 경품 받기*/
  const handleClickApply = async () => {
    logAnalyticsEvent({
      eventName: 'click_participate_promotion',
      params: { promotion_id: PROMO_ID, cta_text: '100% 당첨 경품 받기' },
    });

    if (!isLogin) {
      return navigate('/loginBridge');
    }

    let result = 'pressConfirm';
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
      const isConfirm = await openEvent2ApplyInfo({
        maxApplicationCountPerMember: promotionInfo.maxApplicationCountPerMember,
        canWinningCount: Math.floor(unusedTicketsCount / 5),
      });
      if (!isConfirm) return;

      const { code } = await applyPromotion(activeInventory?.inventoryId);
      if (code === '000000') {
        // 성공
        await openEvent2ApplySucceed();
      } else if (code === '600102') {
        openPromotionEnded();
      } else {
        eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
      }
    }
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
    if (
      !applications.isLoading &&
      applicationsCount >= promotionInfo.maxApplicationCountPerMember
    ) {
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

  const renderCheckpoint = (index: number) => (
    <S.CheckpointText key={index}>
      {index === 0 ? <S.FlagIcon src={flagSrc} /> : index + '명'}
    </S.CheckpointText>
  );

  return (
    <S.Container>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div style={{ marginBottom: 14 }}>
          <YellowChip>EVENT 2</YellowChip>
        </div>
        <S.Title>
          <RedChip>5명만</RedChip> 초대해도
          <br />
          무조건 드리는 경품!
        </S.Title>
      </div>
      <S.Card>
        <GiftCard
          imageSrc={activeInventory?.imageFileUrl}
          leftBottom={`${(activeInventory?.quantity || 0).toLocaleString()}개 남음`}
        />
        <S.GiftText>경품 달성 현황</S.GiftText>
        <DottedProgressBar
          trackSize={5}
          currentCheckpoint={
            unusedTicketsCount === 0 ? 0 : unusedTicketsCount % 5 === 0 ? 5 : unusedTicketsCount % 5
          }
          renderCheckpoint={renderCheckpoint}
        />
        <BlackBtn
          disabled={!!coverContent || (isLogin && unusedTicketsCount < 5)}
          onClick={handleClickApply}>
          100% 당첨 경품 받기
        </BlackBtn>
        {coverContent && <GiftCardCover>{coverContent}</GiftCardCover>}
      </S.Card>
    </S.Container>
  );
};

export default Event2;
