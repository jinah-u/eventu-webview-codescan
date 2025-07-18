import {
  RedChip,
  TransparentChip,
  YellowChip,
} from 'pages/promotion/component/Chips/PromotionChips';
import * as S from './index.style';
import giftSrc from 'assets/images/pages/promotion/memberInvite/gift_starbucks_americano.png';
import flagSrc from 'assets/images/pages/promotion/memberInvite/ic_flag.png';
import DottedProgressBar from 'components/progressBar/DottedProgressBar';
import usePromotionQuery from 'queries/usePromotionQuery';
import BlackBtn from 'pages/promotion/component/Buttons/BlackBtn';
import useSse from 'hooks/useServerSentEvent';
import { InventoryWithStatsResponse, PromotionInfoResponse } from 'types/marketingPromotion';
import PromotionService from 'services/promotionService';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { PostMessageService } from 'services';
import usePromotionModal from '../../hook/usePromoModal';
import eventUQueryClient from 'queries/eventUQueryClient';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';
import { usePostMessage } from 'hooks';
import { EVENT2_PROMO_ID, EVENT2_REWARD_NM, PROMO_ID } from '../../constant';
import dayjs from 'dayjs';

interface Proos {
  promotionInfo?: PromotionInfoResponse;
  isLogin: boolean;
  isApplicationPeriod: boolean;
}
const Event2 = ({ promotionInfo, isLogin, isApplicationPeriod }: Proos) => {
  const promotionId = EVENT2_PROMO_ID;
  const promoService = new PromotionService();
  const msgService = new PostMessageService();

  const { useGetTicketList, useGetApplicationList, useApplyPromotion } =
    usePromotionQuery(promotionId);
  const { openPromotionEnded, openEvent2ApplyInfo, openEvent2ApplySucceed } =
    usePromotionModal(msgService);
  const unusedTicket = useGetTicketList({ enabled: isLogin, containUsedTicket: false });
  const { message: inventories } = useSse<InventoryWithStatsResponse[]>({
    enabled: true,
    endpoint: `${promoService.getBaseUrl()}/${promotionId}/subscribe`,
  });
  const inventory = inventories
    ?.filter(item => item.activeStartDtm <= dayjs().unix() && dayjs().unix() <= item.activeEndDtm)
    .sort((a, b) => b.activeEndDtm - a.activeEndDtm)
    .at(0);

  const applications = useGetApplicationList(isLogin);
  const { mutateAsync: applyPromotion } = useApplyPromotion();
  const navigate = useCustomNavigate();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const renderBtn = () => {
    if (!isLogin) {
      return <BlackBtn onClick={() => navigate('/loginBridge')}>100% 당첨 경품 받기</BlackBtn>;
    }
    const unusedTicketCnt = unusedTicket.data?.result?.pagination?.total || 0;
    if (unusedTicketCnt >= 5) {
      return (
        <BlackBtn
          onClick={async () => {
            const isConfirm = await openEvent2ApplyInfo({
              maxApplicationCountPerMember: promotionInfo.maxApplicationCountPerMember,
              canWinningCount: Math.floor(unusedTicketCnt / 5),
            });
            if (!isConfirm) return;

            const { code, messages } = await applyPromotion(inventory.inventoryId);
            if (code === '000000') {
              logAnalyticsEvent({
                eventName: 'promo_view_reward_success_popup',
                params: {
                  promo_id: PROMO_ID,
                  reward_name: EVENT2_REWARD_NM,
                  issued_reward_quantity: applications.data?.result?.pagination?.total + 1, // 성공했으므로 +1
                },
              });
            } else {
              logAnalyticsEvent({
                eventName: 'promo_reward_failure',
                params: {
                  promo_id: PROMO_ID,
                  reward_name: EVENT2_REWARD_NM,
                  issued_reward_quantity: applications.data?.result?.pagination?.total,
                  failure_reason: messages.join(', '),
                },
              });
            }

            if (code === '000000') {
              // 성공
              await openEvent2ApplySucceed(Math.floor(unusedTicketCnt / 5) - 1);
            } else if (code === '600102') {
              openPromotionEnded();
            } else {
              eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
            }
          }}>
          100% 당첨 경품 받기
        </BlackBtn>
      );
    }
    return <BlackBtn disabled>100% 당첨 경품 받기</BlackBtn>;
  };

  const renderCover = () => {
    const shouldShowCover = (() => {
      if (!isApplicationPeriod) return true;
      if (inventory?.quantity === 0) return true;

      const [appCnt, maxAppCnt] = [
        applications.data?.result?.pagination?.total || 0,
        promotionInfo?.maxApplicationCountPerMember || 0,
      ];
      if (promotionInfo && !applications.isLoading && appCnt >= maxAppCnt) return true;

      return false;
    })();

    return shouldShowCover ? <S.CardCover>참여 마감</S.CardCover> : <></>;
  };

  return (
    <S.Container>
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <div style={{ marginBottom: 14 }}>
          <YellowChip>EVENT 2</YellowChip>
        </div>
        <S.Title>
          <RedChip>5명</RedChip> 초대하면 <S.TitleUnderline>100%</S.TitleUnderline> 당첨
        </S.Title>
      </div>
      <S.Card>
        <S.GiftCard>
          <S.GiftImage src={giftSrc} />
          <TransparentChip>{(inventory?.quantity || 0).toLocaleString()}개 남음</TransparentChip>
        </S.GiftCard>
        <S.GiftText>경품 달성 현황</S.GiftText>
        <DottedProgressBar
          trackSize={5}
          currentCheckpoint={(() => {
            const unusedCnt = unusedTicket.data?.result?.pagination?.total || 0;
            if (unusedCnt === 0) return 0;
            if (unusedCnt % 5 === 0) return 5;
            return unusedCnt % 5;
          })()}
          renderCheckpoint={index => (
            <S.CheckpointText key={index}>
              {index === 0 ? <S.FlagIcon src={flagSrc} /> : index + '명'}
            </S.CheckpointText>
          )}
        />
        {renderBtn()}
        {renderCover()}
      </S.Card>
    </S.Container>
  );
};

export default Event2;
