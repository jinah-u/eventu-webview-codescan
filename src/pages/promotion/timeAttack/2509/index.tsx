import * as S from './index.style';
import { usePostMessage } from 'hooks';
import { useEffect, useRef } from 'react';
import { PostMessageService } from 'services';
import { PAGE_URL, PROMO_ID } from './constant';
import BannerTop from './component/BannerTop';
import { ButtonBase } from '@mui/material';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import Footer from './component/Footer';
import PushAgreement from './component/PushAgreement';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import dayjs from 'dayjs';
import eventUQueryClient from 'queries/eventUQueryClient';
import { snackbarStore } from 'stores';
import usePromotionQuery from 'queries/usePromotionQuery';
import AspectRatioImage from 'components/image/AspectRatioImage';
import ImgBtmSrc from 'assets/images/pages/promotion/timeAttack/img_btm_2509.png';
import StageList from './component/StageList';

const TimeAttack2509Page = () => {
  const msgService = new PostMessageService();
  const containerRef = useRef<HTMLDivElement>(null);

  const postMessage = usePostMessage(msgService);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const navigate = useCustomNavigate();
  const openToSnackbar = snackbarStore(state => state.openToSnackbar);

  const promoQueries = usePromotionQuery(8);
  const promotion = promoQueries.useGetPromotionInfo();
  const isApplicationPeriod = dayjs().isBetween(
    dayjs.unix(promotion.data?.result?.applyStartDtm || 0),
    dayjs.unix(promotion.data?.result?.applyEndDtm || 0),
  );

  useEffect(() => {
    postMessage.logAnalyticsEvent({ eventName: 'promo_view', params: { promo_id: PROMO_ID } });
  }, []);

  const handleClickToggle = async (ev: React.ChangeEvent<HTMLInputElement>) => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    const isTurnedOn = ev.target.checked;
    if (isTurnedOn) {
      openToSnackbar(
        `[이벤트U] ${dayjs().format('YYYY-MM-DD')}\n마케팅 정보 수신 동의가 처리되었습니다.`,
      );
      postMessage.logAnalyticsEvent({
        eventName: 'notify_on_marketing_toggle',
        params: { page_url: PAGE_URL, promo_id: PROMO_ID },
      });
    } else {
      openToSnackbar(
        `[이벤트U] ${dayjs().format('YYYY-MM-DD')}\n마케팅 정보 수신 동의가 거부되었습니다.`,
      );
      postMessage.logAnalyticsEvent({
        eventName: 'notify_off_marketing_toggle',
        params: { page_url: PAGE_URL, promo_id: PROMO_ID },
      });
    }

    eventUQueryClient.invalidateQueries({ queryKey: ['auth', 'checkSessionWithoutIntercept'] });
  };

  const handleClickBack = () => {
    navigate(-1);
  };

  return (
    <S.Container ref={containerRef}>
      <S.SubContainer>
        <BannerTop />
        <S.FixedTop>
          <ButtonBase onClick={handleClickBack}>
            <CloseIcon width={32} height={32} />
          </ButtonBase>
        </S.FixedTop>
        <StageList isChallengePeriod={isApplicationPeriod} />
        <PushAgreement
          onClickToggle={handleClickToggle}
          isToggleOn={checkSession.data?.data?.result?.marketingYn === 'Y'}
        />
        <AspectRatioImage ratio={{ x: 1.9, y: 1 }} src={ImgBtmSrc} />
        <Footer />
      </S.SubContainer>
    </S.Container>
  );
};

export default TimeAttack2509Page;
