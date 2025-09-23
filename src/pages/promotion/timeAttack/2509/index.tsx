import * as S from './index.style';
import { useEffect, useRef } from 'react';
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
import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';

const TimeAttack2509Page = () => {
  const msgService = new PostMessageService();
  const containerRef = useRef<HTMLDivElement>(null);

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const navigate = useCustomNavigate();
  const openToSnackbar = snackbarStore(state => state.openToSnackbar);
  const postMessage = usePostMessage(msgService);
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const promoQueries = usePromotionQuery(8);
  const promotion = promoQueries.useGetPromotionInfo();
  const isApplicationPeriod =
    promotion.data?.result?.applyStartDtm && promotion.data?.result?.applyEndDtm
      ? dayjs().isBetween(
          dayjs.unix(promotion.data.result.applyStartDtm),
          dayjs.unix(promotion.data.result.applyEndDtm),
        )
      : undefined;

  const handleClickToggle = async (ev: React.ChangeEvent<HTMLInputElement>) => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    const isTurnedOn = ev.target.checked;
    if (isTurnedOn) {
      const result = await postMessage.updateMarketingPush('Y');
      if (result.payload.subscribeYn === 'Y') {
        openToSnackbar(
          `[이벤트U] ${dayjs().format('YYYY-MM-DD')}\n마케팅 정보 수신 동의가 처리되었습니다.`,
        );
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

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'view_promotion', params: { promotion_id: 8 } });
  }, []);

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
