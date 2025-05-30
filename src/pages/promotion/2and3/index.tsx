import * as S from './index.style';
import { useEffect, useRef } from 'react';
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
import { ButtonBase } from '@mui/material';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';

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
   * event1
   */
  const promo2Queries = usePromotionQuery(2);
  const promo2 = promo2Queries.useGetPromotionInfo();
  const isPromo2ApplicationPeriod = dayjs().isBetween(
    dayjs.unix(promo2.data?.result?.applyStartDtm || 0),
    dayjs.unix(promo2.data?.result?.applyEndDtm || 0),
  );
  const isPromo2ShowWinningPeriod = dayjs().isBetween(
    dayjs.unix(promo2.data?.result?.showWinningStartDtm || 0),
    dayjs.unix(promo2.data?.result?.showWinningEndDtm || 0),
  );

  /**
   * event2
   */
  const promo3Queries = usePromotionQuery(3);
  const promo3 = promo3Queries.useGetPromotionInfo();
  const isPromo3ApplicationPeriod = dayjs().isBetween(
    dayjs.unix(promo3.data?.result?.applyStartDtm || 0),
    dayjs.unix(promo3.data?.result?.applyEndDtm || 0),
  );

  const isAllPromoApplicationEnded = !isPromo2ApplicationPeriod && !isPromo3ApplicationPeriod;

  useEffect(() => {
    postMessage.logAnalyticsEvent({
      eventName: 'promo_view',
      params: { promo_id: '2and3' },
    });
  }, []);

  /**
   * Reload after the period has ended
   */
  useEffect(() => {
    const interval = setInterval(() => {
      const promo2Data = promo2.data?.result;
      const promo3Data = promo3.data?.result;
      let shouldReload = false;

      if (isPromo2ApplicationPeriod && promo2Data?.applyStartDtm && promo2Data?.applyEndDtm) {
        const isInPeriod = dayjs().isBetween(
          dayjs.unix(promo2Data.applyStartDtm),
          dayjs.unix(promo2Data.applyEndDtm),
        );
        shouldReload = !isInPeriod;
      }
      if (
        isPromo2ShowWinningPeriod &&
        promo2Data?.showWinningStartDtm &&
        promo2Data?.showWinningEndDtm
      ) {
        const isInPeriod = dayjs().isBetween(
          dayjs.unix(promo2Data.showWinningStartDtm),
          dayjs.unix(promo2Data.showWinningEndDtm),
        );
        shouldReload = !isInPeriod;
      }
      if (isPromo3ApplicationPeriod && promo3Data?.applyStartDtm && promo3Data?.applyEndDtm) {
        const isInPeriod = dayjs().isBetween(
          dayjs.unix(promo3Data.applyStartDtm),
          dayjs.unix(promo3Data.applyEndDtm),
        );
        shouldReload = !isInPeriod;
      }
      shouldReload && eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [
    isPromo2ApplicationPeriod,
    isPromo2ShowWinningPeriod,
    isPromo3ApplicationPeriod,
    promo2,
    promo3,
  ]);

  /**
   * invitation code
   */
  const myCode = useGetMyInviteCode(isLogin);
  const myInviteCode = myCode.data?.result?.inviteCd || '';

  const handleClickCopy = () => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    if (isAllPromoApplicationEnded) {
      return openPromotionEnded();
    }

    copyToClipboard(myInviteCode);
    openToSnackbar('추천코드가 복사되었어요');
  };

  const handleClickShare = () => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    if (isAllPromoApplicationEnded) {
      return openPromotionEnded();
    }
    copyToClipboard(myInviteCode);
    openShareSheet({
      message: [
        '🎉 100만원 상품권, 스타벅스에 도전하세요!',
        '',
        '▼ 친구랑 함께 경품받기  ▼',
        `https://abr.ge/j69xw7?cd=${myInviteCode}`,
        `추천코드: ${myInviteCode}`,
        '',
        '✅이벤트 페이지에서 추천코드를 입력해주세요.',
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
          postMessage.logAnalyticsEvent({
            eventName: 'notify_on_marketing_toggle',
            params: { page_url: '/promotion/2and3', promo_id: '2and3' },
          });
        }
      }
    } else {
      const result = await postMessage.updateMarketingPush('N');
      if (result.payload.subscribeYn === 'N') {
        openToSnackbar(
          `[이벤트U] ${dayjs().format('YYYY-MM-DD')}\n마케팅 정보 수신 동의가 거부되었습니다.`,
        );
        postMessage.logAnalyticsEvent({
          eventName: 'notify_off_marketing_toggle',
          params: { page_url: '/promotion/2and3', promo_id: '2and3' },
        });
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
        promotionInfo={promo2.data?.result}
        isApplicationPeriod={isPromo2ApplicationPeriod}
        isShowWinningPeriod={isPromo2ShowWinningPeriod}
        isLogin={isLogin}
        nickname={nickname}
        onClickShare={() => {
          postMessage.logAnalyticsEvent({
            eventName: 'invite_click_sharemycode',
            params: {
              user_referral_code: myInviteCode,
              page_url: '/promotion/2and3',
              promo_id: '2and3',
            },
          });
          postMessage.logAnalyticsEvent({
            eventName: 'promo_share_button',
            params: { promo_id: '2and3', button_type: 'inpage' },
          });
          handleClickShare();
        }}
      />
      <Section2
        promotionInfo={promo3.data?.result}
        isLogin={isLogin}
        isApplicationPeriod={isPromo3ApplicationPeriod}
      />
      <Description />
      <Invitation
        inputRef={inputRef}
        containerRef={inviContainerRef}
        isLogin={isLogin}
        isApplicationPeriod={!isAllPromoApplicationEnded}
        myInviteCode={myInviteCode}
        onClickCopy={() => {
          postMessage.logAnalyticsEvent({
            eventName: 'invite_click_copymycode',
            params: {
              user_referral_code: myInviteCode,
              page_url: '/promotion/2and3',
              promo_id: '2and3',
            },
          });
          postMessage.logAnalyticsEvent({
            eventName: 'user_referral_code',
            params: { page_url: '/promotion/2and3', promo_id: '2and3' },
          });
          handleClickCopy();
        }}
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
        <S.CustomEventUBtn
          buttontype="primaryFilled2"
          fullWidth
          onClick={handleClickWriteCode}
          disabled={isAllPromoApplicationEnded}>
          추천코드 입력하기
        </S.CustomEventUBtn>
        <S.CustomEventUBtn
          buttontype="primaryFilled"
          fullWidth
          onClick={() => {
            postMessage.logAnalyticsEvent({
              eventName: 'invite_click_sharemycode',
              params: {
                user_referral_code: myInviteCode,
                page_url: '/promotion/2and3',
                promo_id: '2and3',
              },
            });
            postMessage.logAnalyticsEvent({
              eventName: 'promo_share_button',
              params: { promo_id: '2and3', button_type: 'floating' },
            });
            handleClickShare();
          }}
          disabled={isAllPromoApplicationEnded}>
          친구 초대하기
        </S.CustomEventUBtn>
      </S.FixedBottom>
    </S.Container>
  );
};

export default Promo2And3Page;
