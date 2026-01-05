import * as S from './index.style';
import { useEffect, useRef } from 'react';

import bgSrc from 'assets/images/pages/promotion/timeAttack/2601/img_bg.png';
import Btn1 from 'assets/images/pages/promotion/timeAttack/2601/btn/btn1.png';
import Btn2 from 'assets/images/pages/promotion/timeAttack/2601/btn/btn2.png';
import Btn3 from 'assets/images/pages/promotion/timeAttack/2601/btn/btn3.png';
import FinishBtn1 from 'assets/images/pages/promotion/timeAttack/2601/btn/disabled-btn1.png';
import FinishBtn2 from 'assets/images/pages/promotion/timeAttack/2601/btn/disabled-btn2.png';
import FinishBtn3 from 'assets/images/pages/promotion/timeAttack/2601/btn/disabled-btn3.png';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import { PostMessageService } from 'services';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import useWindowOpenNavigate from 'hooks/useWindowOpenNavigate.hook';
import { WEEKLY_RELAY_EVENT_ID } from './constant';
import usePromotionQuery from 'queries/usePromotionQuery';
import dayjs from 'dayjs';
import { ButtonBase } from '@mui/material';
import { useModal, usePostMessage } from 'hooks';
import { snackbarStore } from 'stores';
import eventUQueryClient from 'queries/eventUQueryClient';

const PROMOTION_ID = 10;

const TimeAttack2512Page = () => {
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
  const promoQueries = usePromotionQuery(PROMOTION_ID);
  const promotion = promoQueries.useGetPromotionInfo();
  const isApplicationPeriod =
    promotion.data?.result?.applyStartDtm && promotion.data?.result?.applyEndDtm
      ? dayjs().isBetween(
          dayjs.unix(promotion.data.result.applyStartDtm),
          dayjs.unix(promotion.data.result.applyEndDtm),
        )
      : undefined;

  const handleClickBack = () => navigate(-1);

  const handleClickButton = async ({
    open = false,
    linkUrl,
    isRequireMarketingAgree = false,
  }: {
    open?: boolean;
    linkUrl: string;
    isRequireMarketingAgree?: boolean;
  }) => {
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
    logAnalyticsEvent({ eventName: 'view_promotion', params: { promotion_id: PROMOTION_ID } });
  }, []);

  return (
    <S.Container ref={containerRef}>
      <S.BackgroundImg src={bgSrc} />
      <S.FixedTop>
        <ButtonBase onClick={handleClickBack}>
          <CloseIcon width={32} height={32} />
        </ButtonBase>
      </S.FixedTop>

      {isApplicationPeriod !== undefined && (
        <>
          <S.ButtonImg
            src={isApplicationPeriod ? Btn1 : FinishBtn1}
            top={788}
            onClick={() => handleClickButton({ open: true, linkUrl: '/benefit/drawing' })}
          />

          <S.ButtonImg
            src={isApplicationPeriod ? Btn2 : FinishBtn2}
            top={1210}
            onClick={() =>
              handleClickButton({
                linkUrl: `/event/${WEEKLY_RELAY_EVENT_ID}`,
                isRequireMarketingAgree: true,
              })
            }
          />

          <S.ButtonImg
            src={isApplicationPeriod ? Btn3 : FinishBtn3}
            top={1654}
            onClick={() => handleClickButton({ open: true, linkUrl: '/benefit/drawing' })}
          />
        </>
      )}
    </S.Container>
  );
};

export default TimeAttack2512Page;
