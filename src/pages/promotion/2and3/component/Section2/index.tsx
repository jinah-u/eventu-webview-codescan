import {
  RedChip,
  TransparentChip,
  YellowChip,
} from 'pages/promotion/component/chips/PromotionChips';
import * as S from './index.style';
import giftSrc from 'assets/images/pages/promotion/2and3/gift_2.png';
import flagSrc from 'assets/images/pages/promotion/2and3/ic_flag.png';
import DottedProgressBar from 'components/progressBar/DottedProgressBar';
import usePromotionQuery from 'queries/usePromotionQuery';
import BlackBtn from 'pages/promotion/component/inputs/BlackBtn';
import useSse from 'hooks/useServerSentEvent';
import { InventoryResponse } from 'types/marketingPromotion';
import PromotionService from 'services/promotionService';
import dayjs from 'dayjs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { PostMessageService } from 'services';
import usePromotionModal from 'pages/promotion/hook/usePromoModal';
import eventUQueryClient from 'queries/eventUQueryClient';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';

interface Proos {
  isLogin: boolean;
}
const Section2 = ({ isLogin }: Proos) => {
  const promotionId = 3;
  const promoService = new PromotionService();
  const msgService = new PostMessageService();

  const { useGetPromotionInfo, useGetTicketList, useGetApplicationList, useApplyPromotion } =
    usePromotionQuery(promotionId);
  const { openPromotionEnded, openPromo3ApplyInfo, openPromo3ApplySucceed } =
    usePromotionModal(msgService);
  const promotionInfo = useGetPromotionInfo();
  const isApplicationPeriod = dayjs().isBetween(
    dayjs.unix(promotionInfo.data?.result?.applyStartDtm || 0),
    dayjs.unix(promotionInfo.data?.result?.applyEndDtm || 0),
  );
  const unusedTicket = useGetTicketList({ enabled: isLogin, containUsedTicket: false });
  const { message: inventory } = useSse<InventoryResponse>({
    enabled: true,
    endpoint: `${promoService.getBaseUrl()}/${promotionId}/subscribe`,
  });
  const applications = useGetApplicationList(isLogin);
  const { mutateAsync: applyPromotion } = useApplyPromotion();
  const navigate = useCustomNavigate();

  const renderBtn = () => {
    if (!isLogin) {
      return <BlackBtn onClick={() => navigate('/loginBridge')}>100% 당첨 경품 받기</BlackBtn>;
    }
    if (!isApplicationPeriod) {
      return <BlackBtn onClick={() => openPromotionEnded()}>100% 당첨 경품 받기</BlackBtn>;
    }
    const unusedTicketCnt = unusedTicket.data?.result?.pagination?.total || 0;
    if (unusedTicketCnt >= 5) {
      return (
        <BlackBtn
          onClick={async () => {
            await openPromo3ApplyInfo(Math.floor(unusedTicketCnt / 5));
            const { code } = await applyPromotion();
            if (code === '000000') {
              // 성공
              await openPromo3ApplySucceed(Math.floor(unusedTicketCnt / 5) - 1);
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
        promotionInfo.data?.result?.maxApplicationCountPerMember || 0,
      ];
      if (!applications.isLoading && !promotionInfo.isLoading && appCnt >= maxAppCnt) return true;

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
          <RedChip>5명</RedChip> 초대하면 <S.TitleUnderline>100%</S.TitleUnderline>
          당첨
        </S.Title>
      </div>
      <S.Card>
        <S.GiftCard>
          <S.GiftImage src={giftSrc} />
          <TransparentChip>{inventory?.quantity || 0}개 남음</TransparentChip>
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

export default Section2;
