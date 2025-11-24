import * as S from './index.style';
import { useEffect, useRef } from 'react';
import BannerTop from './component/BannerTop';
import { ButtonBase } from '@mui/material';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import Footer from './component/Footer';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import dayjs from 'dayjs';
import { snackbarStore } from 'stores';
import usePromotionQuery from 'queries/usePromotionQuery';
import AspectRatioImage from 'components/image/AspectRatioImage';
import ImgBtmSrc from 'assets/images/pages/promotion/timeAttack/img_btm_2509.png';
import StageList, { StageItem } from './component/StageList';
import { useModal, usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import eventUQueryClient from '../../../../queries/eventUQueryClient';
import useWindowOpenNavigate from '../../../../hooks/useWindowOpenNavigate.hook';

const TimeAttack2509Page = () => {
  const msgService = new PostMessageService();
  const { isWebView } = msgService;
  const containerRef = useRef<HTMLDivElement>(null);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const navigate = useCustomNavigate();
  const { openNavigate } = useWindowOpenNavigate();
  const { openMarketingAgree } = useModal(msgService);
  const openToSnackbar = snackbarStore(state => state.openToSnackbar);
  const postMessage = usePostMessage(msgService);
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const isMarketingAgreed = checkSession.data?.data?.result?.marketingSettingYn === 'Y';
  const promoQueries = usePromotionQuery(8);
  const promotion = promoQueries.useGetPromotionInfo();

  const isApplicationPeriod =
    promotion.data?.result?.applyStartDtm && promotion.data?.result?.applyEndDtm
      ? dayjs().isBetween(
          dayjs.unix(promotion.data.result.applyStartDtm),
          dayjs.unix(promotion.data.result.applyEndDtm),
        )
      : undefined;

  const handleClickBack = () => navigate(-1);

  const handleClickStageItems = async ({
    open = false,
    linkUrl,
    isRequireMarketingAgree = false,
  }: StageItem) => {
    if (isWebView) {
      if (!isLogin) {
        return navigate('/loginBridge');
      }
      if (!isApplicationPeriod) return;

      let result = 'pressConfirm';
      /*마케팅 푸시 알림 동의가 필수 인 경우*/
      if (isRequireMarketingAgree) {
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
      }
      if (result === 'pressConfirm') {
        open ? openNavigate(linkUrl) : navigate(linkUrl);
      }
    } else alert('webview 환경에서 실행해주세요.');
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
        <StageList
          isChallengePeriod={isApplicationPeriod}
          handleClickStageItems={handleClickStageItems}
        />
        <AspectRatioImage ratio={{ x: 1.9, y: 1 }} src={ImgBtmSrc} />
        <Footer />
      </S.SubContainer>
    </S.Container>
  );
};

export default TimeAttack2509Page;
