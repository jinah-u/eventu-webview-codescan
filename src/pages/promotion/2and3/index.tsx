import * as S from './index.style';
import { useRef } from 'react';
import BannerTop from './component/BannerTop';
import Description from './component/Description';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import Footer from './component/Footer';
import Invitation from './component/Invitation';
import PushAgreement from './component/PushAgreement';
import Section1 from './component/Section1';
import Section2 from './component/Section2';
import { useCheckSessionWithoutIntercept, useGetMyInviteCode } from 'queries/useMemberQuery';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { copyToClipboard } from 'utils/clipboard';
import { snackbarStore } from 'stores';
import usePromotionQuery from 'queries/usePromotionQuery';
import dayjs from 'dayjs';
import usePromotionModal from '../hook/usePromoModal';
import eventUQueryClient from 'queries/eventUQueryClient';
import { EventUBtn } from 'components';
import { ButtonBase } from '@mui/material';

const Promo2And3Page = () => {
  const msgService = new PostMessageService();
  const containerRef = useRef<HTMLDivElement>(null);
  const inviContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const nickname = checkSession.data?.data?.result?.nickname || '';
  const navigate = useCustomNavigate();
  const openToSnackbar = snackbarStore(state => state.openToSnackbar);
  const { shareSheet: openShareSheet } = usePostMessage(msgService);
  const { openPromotionEnded, openConfirmMarketingPush, openAlertMarketingPush } =
    usePromotionModal(msgService);
  const postMessage = usePostMessage(msgService);

  /**
   * promotion1
   */
  const promo2Queries = usePromotionQuery(2);
  const promo2 = promo2Queries.useGetPromotionInfo(isLogin);
  const isPromo2ApplicationPeriod = dayjs().isBetween(
    dayjs.unix(promo2.data?.result?.applyStartDtm || 0),
    dayjs.unix(promo2.data?.result?.applyEndDtm || 0),
  );
  const isShowWinningPeriod = dayjs().isBetween(
    dayjs.unix(promo2.data?.result?.showWinningStartDtm || 0),
    dayjs.unix(promo2.data?.result?.showWinningEndDtm || 0),
  );

  /**
   * promotion2
   */
  const promo3Queries = usePromotionQuery(3);
  const promo3 = promo3Queries.useGetPromotionInfo(isLogin);
  const isPromo3ApplicationPeriod = dayjs().isBetween(
    dayjs.unix(promo3.data?.result?.applyStartDtm || 0),
    dayjs.unix(promo3.data?.result?.applyEndDtm || 0),
  );

  const isAllPromoApplicationEnded = !isPromo2ApplicationPeriod && !isPromo3ApplicationPeriod;

  /**
   * invitation code
   */
  const myCode = useGetMyInviteCode(isLogin);
  const myInviteCode = myCode.data?.result?.inviteCd || '';

  const handleClickCopy = () => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    if (!isPromo2ApplicationPeriod && !isPromo3ApplicationPeriod) {
      return openPromotionEnded();
    }

    copyToClipboard(myInviteCode);
    openToSnackbar('추천 코드가 복사되었어요');
  };

  const handleClickShare = () => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    if (!isPromo2ApplicationPeriod && !isPromo3ApplicationPeriod) {
      return openPromotionEnded();
    }
    copyToClipboard(myInviteCode);
    openShareSheet({
      message: [
        '🎉 {100만원 상품권}, {스타벅스} 당첨!',
        '친구와 이벤트U에서 경품에 도전하세요.',
        '',
        '▼ 지금 참여하기 ▼',
        `https://abr.ge/k4g9zr?cd=${myInviteCode}`,
        `추천코드: ${myInviteCode}`,
        '',
        '이벤트 페이지에서 추천코드를 입력해주세요.',
      ].join('\n'),
    });
  };

  const handleClickWriteCode = () => {
    inputRef.current?.focus({ preventScroll: true });
    containerRef.current?.scrollTo({
      top: inviContainerRef.current?.offsetTop,
      behavior: 'smooth',
    });
  };

  const handleClickToggle = async (ev: React.ChangeEvent<HTMLInputElement>) => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    const isTurnedOn = ev.target.checked;
    if (isTurnedOn) {
      const isConfirm = await openConfirmMarketingPush();
      if (isConfirm) {
        const result = await postMessage.updateMarketingPush('Y');
        if (result.payload.subscribeYn === 'Y') {
          await openAlertMarketingPush();
        }
      }
    } else {
      const result = await postMessage.updateMarketingPush('N');
      if (result.payload.subscribeYn === 'N') {
        openToSnackbar(
          `[이벤트U] ${dayjs().format('YYYY-MM-DD')}\n마케팅 정보 수신 동의가 거부되었습니다.`,
        );
      }
    }

    eventUQueryClient.invalidateQueries({ queryKey: ['auth', 'checkSessionWithoutIntercept'] });
  };

  const handleClickBack = () => {
    navigate(-1);
  };

  return (
    <S.Container ref={containerRef}>
      <BannerTop />
      <Section1
        isLogin={isLogin}
        isApplicationPeriod={isPromo2ApplicationPeriod}
        isShowWinningPeriod={isShowWinningPeriod}
        nickname={nickname}
        onClickShare={handleClickShare}
      />
      <Section2 isLogin={isLogin} isApplicationPeriod={isPromo3ApplicationPeriod} />
      <Description />
      <Invitation
        inputRef={inputRef}
        containerRef={inviContainerRef}
        isLogin={isLogin}
        isApplicationPeriod={!isAllPromoApplicationEnded}
        myInviteCode={myInviteCode}
        onClickCopy={handleClickCopy}
      />
      <PushAgreement
        onClickToggle={handleClickToggle}
        isToggleOn={checkSession.data?.data?.result?.marketingYn === 'Y'}
      />
      <Footer />
      <S.FixedTop>
        <ButtonBase onClick={handleClickBack}>
          <CloseIcon width={32} height={32} />
        </ButtonBase>
      </S.FixedTop>
      <S.FixedBottom>
        <EventUBtn
          buttontype="primaryFilled2"
          fullWidth
          onClick={handleClickWriteCode}
          disabled={isAllPromoApplicationEnded}>
          추천 코드 입력하기
        </EventUBtn>
        <EventUBtn
          buttontype="primaryFilled"
          fullWidth
          onClick={handleClickShare}
          disabled={isAllPromoApplicationEnded}>
          친구 초대하기
        </EventUBtn>
      </S.FixedBottom>
    </S.Container>
  );
};

export default Promo2And3Page;
