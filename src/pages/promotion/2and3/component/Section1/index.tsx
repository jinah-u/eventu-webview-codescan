import { PurpleChip, RedChip, YellowChip } from 'pages/promotion/component/chips/PromotionChips';
import giftSrc from 'assets/images/pages/promotion/2and3/gift_1.png';
import * as S from './index.style';
import BlackBtn from 'pages/promotion/component/inputs/BlackBtn';
import usePromotionQuery from 'queries/usePromotionQuery';
import { EventUTypography } from 'components';
import dayjs from 'dayjs';
import couponSrc from 'assets/images/pages/promotion/2and3/ic_coupon.png';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import usePromotionModal from 'pages/promotion/hook/usePromoModal';
import { PostMessageService } from 'services';
import eventUQueryClient from 'queries/eventUQueryClient';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';

interface Props {
  isLogin: boolean;
  nickname: string;
  onClickShare: () => void;
}
const Section1 = ({ isLogin, nickname, onClickShare }: Props) => {
  const promotionId = 2;
  const msgService = new PostMessageService();
  const {
    useGetPromotionInfo,
    useGetTicketList,
    useGetApplicationList,
    useGetWinningList,
    useApplyPromotion,
  } = usePromotionQuery(promotionId);
  const { mutateAsync: applyPromotion, isPending: isApplicationPending } = useApplyPromotion();
  const promotionInfo = useGetPromotionInfo();
  const isApplicationPeriod = dayjs().isBetween(
    dayjs.unix(promotionInfo.data?.result?.applyStartDtm || 0),
    dayjs.unix(promotionInfo.data?.result?.applyEndDtm || 0),
  );
  const isShowWinningPeriod = dayjs().isBetween(
    dayjs.unix(promotionInfo.data?.result?.showWinningStartDtm || 0),
    dayjs.unix(promotionInfo.data?.result?.showWinningEndDtm || 0),
  );
  const winning = useGetWinningList(isLogin);
  const isWinner = winning.data?.result?.pagination.total > 0;
  const unusedTicket = useGetTicketList({ enabled: isLogin, containUsedTicket: false });
  const application = useGetApplicationList(isLogin);
  const navigate = useCustomNavigate();
  const { openPromotionEnded, openPromo2ApplyFailedByTicket, openPromo2ApplySucceed } =
    usePromotionModal(msgService);

  const handleClickApply = async () => {
    if (isApplicationPending) {
      return;
    }
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    if (!isApplicationPeriod) {
      return openPromotionEnded();
    }

    const unusedCount = unusedTicket.data?.result?.pagination?.total || 0;
    if (unusedCount < 1) {
      await openPromo2ApplyFailedByTicket();
      return setTimeout(() => {
        onClickShare();
      }, 300);
    }

    const { code } = await applyPromotion();
    if (code) {
      if (code === '000000') {
        await openPromo2ApplySucceed();
      } else if (code === '600102') {
        await openPromotionEnded();
      }
      eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
    }
  };

  const renderCover = () => {
    if (promotionInfo.isLoading || isApplicationPeriod) {
      return <></>;
    }
    if (isWinner && isShowWinningPeriod) {
      return (
        <S.GiftCardCover>
          <div>
            {nickname}님
            <br />
            <S.GiftTextHighlight>당첨을 축하합니다!</S.GiftTextHighlight>
          </div>
          <EventUTypography typographyKey="body3M" colorKey="white">
            {dayjs.unix(promotionInfo.data?.result?.showWinningStartDtm || 0).format('MM/DD')}{' '}
            발송된 당첨 안내 문자메시지를 꼭 확인해주세요
          </EventUTypography>
        </S.GiftCardCover>
      );
    }

    return (
      <S.GiftCardCover>
        참여 마감
        <EventUTypography typographyKey="body3M" colorKey="white">
          다음 이벤트를 기대해주세요!
        </EventUTypography>
      </S.GiftCardCover>
    );
  };

  const renderUnusedTickets = () => {
    if (!isLogin) {
      return (
        <EventUTypography typographyKey="body1B" colorKey="brand50">
          ? 장
        </EventUTypography>
      );
    }
    if (!isApplicationPeriod) {
      return (
        <EventUTypography typographyKey="body1B" colorKey="black90">
          - 장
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
    if (!isLogin) {
      return (
        <EventUTypography typographyKey="body3M" colorKey="black100">
          ? 장
        </EventUTypography>
      );
    }
    if (!isApplicationPeriod) {
      return (
        <EventUTypography typographyKey="body3M" colorKey="black100">
          - 장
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
          친구 초대하고
          <br />
          <RedChip>100만원 상품권</RedChip> 받아가세요
        </S.Title>
      </div>
      <S.Card>
        <S.GiftCard>
          <S.GiftImage src={giftSrc} />
          <PurpleChip>1명</PurpleChip>
          {renderCover()}
        </S.GiftCard>
        <S.GiftText>백화점 상품권 100만원</S.GiftText>
        <BlackBtn onClick={handleClickApply}>응모하기</BlackBtn>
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
          colorKey="white">{`※ 당첨자는 ‘설정’> ‘계정관리’ > ‘휴대폰 번호’에 등록된 연락처로 개별 연락드릴 예정이니 이벤트 기간 내 정보를 꼭 확인해주세요`}</EventUTypography>
      </div>
    </S.Container>
  );
};

export default Section1;
