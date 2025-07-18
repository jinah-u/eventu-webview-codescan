import {
  PurpleChip,
  RedChip,
  TransparentChip,
  YellowChip,
} from 'pages/promotion/component/Chips/PromotionChips';
import giftSrc from 'assets/images/pages/promotion/memberInvite/gift_shinsegae_10k.png';
import * as S from './index.style';
import BlackBtn from 'pages/promotion/component/Buttons/BlackBtn';
import usePromotionQuery from 'queries/usePromotionQuery';
import { EventUTypography } from 'components';
import dayjs from 'dayjs';
import couponSrc from 'assets/images/pages/promotion/memberInvite/ic_coupon.png';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import usePromotionModal from '../../hook/usePromoModal';
import { PostMessageService } from 'services';
import eventUQueryClient from 'queries/eventUQueryClient';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';
import { InventoryWithStatsResponse, PromotionInfoResponse } from 'types/marketingPromotion';
import { usePostMessage } from 'hooks';
import { EVENT1_PROMO_ID, PROMO_ID } from '../../constant';
import useSse from 'hooks/useServerSentEvent';
import PromotionService from 'services/promotionService';

interface Props {
  promotionInfo?: PromotionInfoResponse;
  isLogin: boolean;
  isApplicationPeriod: boolean;
  isShowWinningPeriod: boolean;
  nickname: string;
  onClickShare: () => void;
}
const Event1 = ({
  promotionInfo,
  isLogin,
  isApplicationPeriod,
  isShowWinningPeriod,
  nickname,
  onClickShare,
}: Props) => {
  const promotionId = EVENT1_PROMO_ID;
  const msgService = new PostMessageService();
  const { useGetTicketList, useGetApplicationList, useGetWinningList, useApplyPromotion } =
    usePromotionQuery(promotionId);
  const { mutateAsync: applyPromotion, isPending: isApplicationPending } = useApplyPromotion();
  const winning = useGetWinningList(isLogin);
  const unusedTicket = useGetTicketList({ enabled: isLogin, containUsedTicket: false });
  const application = useGetApplicationList(isLogin);
  const navigate = useCustomNavigate();
  const { openPromotionEnded, openEvent1ApplyFailedByTicket, openEvent1ApplySucceed } =
    usePromotionModal(msgService);
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const { message: inventories } = useSse<InventoryWithStatsResponse[]>({
    enabled: true,
    endpoint: `${new PromotionService().getBaseUrl()}/${promotionId}/subscribe`,
  });
  const inventory = inventories
    ?.filter(item => item.activeStartDtm < dayjs().unix() && dayjs().unix() < item.activeEndDtm)
    .sort((a, b) => b.activeEndDtm - a.activeEndDtm)
    .at(0);

  const handleClickApply = async () => {
    logAnalyticsEvent({
      eventName: 'promo_cta_click',
      params: { promo_id: PROMO_ID, button_text: '응모하기' },
    });

    if (isApplicationPending) {
      return;
    }
    if (!isLogin) {
      return navigate('/loginBridge');
    }

    const unusedCount = unusedTicket.data?.result?.pagination?.total || 0;
    if (unusedCount < 1) {
      const isConfirm = await openEvent1ApplyFailedByTicket(
        promotionInfo?.maxObtainableTicketCountPerMember,
      );
      return (
        isConfirm &&
        setTimeout(() => {
          onClickShare();
        }, 300)
      );
    }

    const { code } = await applyPromotion(inventory.inventoryId);
    if (code) {
      if (code === '000000') {
        await openEvent1ApplySucceed();
        logAnalyticsEvent({
          eventName: 'promo_view_participate_complete_popup',
          params: {
            promo_id: PROMO_ID,
            leftover_ticket_quantity: unusedCount - 1,
            issued_ticket_quantity: application.data?.result?.pagination?.total || 0,
          },
        });
      } else if (code === '600102') {
        await openPromotionEnded();
      }
      eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
    }
  };

  const renderCover = () => {
    // 응모 기간 중인 경우
    if (!promotionInfo || isApplicationPeriod) {
      return <></>;
    }

    const isApplicant = isLogin && application.data?.result?.pagination.total > 0;
    const isWinner = isLogin && winning.data?.result?.pagination.total > 0;

    if (isShowWinningPeriod && isApplicant) {
      if (isWinner) {
        // 당첨자인 경우
        return (
          <S.CardCover>
            <div>
              {nickname}님
              <br />
              <S.GiftTextHighlight>당첨을 축하합니다!</S.GiftTextHighlight>
            </div>
            <EventUTypography typographyKey="body3M" colorKey="white">
              {dayjs.unix(promotionInfo?.showWinningStartDtm || 0).format('M/D')} 발송된 당첨 안내
              문자메시지를 꼭 확인해주세요
            </EventUTypography>
          </S.CardCover>
        );
      }

      // 응모자 && 비당첨자인 경우
      return (
        <S.CardCover>
          아쉽지만 당첨되지 않았어요
          <EventUTypography typographyKey="body3M" colorKey="white">
            다음 이벤트를 기대해주세요!
          </EventUTypography>
        </S.CardCover>
      );
    }

    // 미응모자 또는 당첨발표 기간이 아닌 경우
    return (
      <S.CardCover>
        참여 마감
        <EventUTypography typographyKey="body3M" colorKey="white">
          다음 이벤트를 기대해주세요!
        </EventUTypography>
      </S.CardCover>
    );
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
          ? 장
        </EventUTypography>
      );
    }
    return (
      <EventUTypography typographyKey="body1B" colorKey="brand50">
        {(unusedTicket.data?.result?.pagination?.total || 0).toLocaleString()} 장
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
          ? 장
        </EventUTypography>
      );
    }
    return (
      <EventUTypography typographyKey="body3M" colorKey="black100">
        {(application.data?.result?.pagination?.total || 0).toLocaleString()} 장
      </EventUTypography>
    );
  };

  return (
    <S.Container>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div style={{ marginBottom: 14 }}>
          <YellowChip>EVENT 1</YellowChip>
        </div>
        <S.Title>
          친구를 초대한
          <br />
          <RedChip>100명</RedChip> 에게 <RedChip>100%</RedChip> 드려요!
        </S.Title>
      </div>
      <S.Card>
        <S.GiftCard>
          <S.GiftImage src={giftSrc} />
          <PurpleChip>100명</PurpleChip>
          <TransparentChip>
            {(inventory?.applicationCount || 0).toLocaleString()}장 응모 중
          </TransparentChip>
        </S.GiftCard>
        <S.GiftText>백화점 상품권 1만원</S.GiftText>
        <BlackBtn onClick={handleClickApply}>응모하기</BlackBtn>
        {renderCover()}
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
      <div style={{ padding: '0 20px', textAlign: 'center', opacity: 0.7 }}>
        <EventUTypography
          typographyKey="body3M"
          colorKey="white">{`※ 당첨자 발표 후 설정 > 계정 관리 > 휴대폰 번호에 등록된 연락처로 MMS 경품 쿠폰을 발송해드립니다.`}</EventUTypography>
      </div>
    </S.Container>
  );
};

export default Event1;
