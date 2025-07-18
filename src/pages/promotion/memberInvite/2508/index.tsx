import * as S from './index.style';
import { useEffect, useRef } from 'react';
import BannerTop from './BannerTop';
import Description from './Description';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import Footer from './Footer';
import Invitation from './Invitation';
import Event1 from './Event1';
import Event2 from './Event2';
import {
  useCheckSessionWithoutIntercept,
  useGetMyInviteCode,
  useRegisterInviteCode,
} from 'queries/useMemberQuery';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { copyToClipboard } from 'utils/clipboard';
import { snackbarStore } from 'stores';
import usePromotionQuery from 'queries/usePromotionQuery';
import dayjs from 'dayjs';
import usePromotionModal from './hook/usePromoModal';
import eventUQueryClient from 'queries/eventUQueryClient';
import { ButtonBase } from '@mui/material';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';
import { EVENT1_PROMO_ID, EVENT2_PROMO_ID, PAGE_URL, PROMO_ID } from './constant';

const InviteFriend2508Page = () => {
  const msgService = new PostMessageService();
  const containerRef = useRef<HTMLDivElement>(null);
  const inviContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const postMessage = usePostMessage(msgService);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const navigate = useCustomNavigate();
  const openToSnackbar = snackbarStore(state => state.openToSnackbar);
  const { shareSheet: openShareSheet } = usePostMessage(msgService);
  const { openPromotionEnded, openInviteCodeRegistered } = usePromotionModal(msgService);
  const { mutateAsync: registerInviteCode } = useRegisterInviteCode();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  /**
   * event1
   */
  const event1Queries = usePromotionQuery(EVENT1_PROMO_ID);
  const event1 = event1Queries.useGetPromotionInfo();
  const isEvent1ApplicationPeriod = dayjs().isBetween(
    dayjs.unix(event1.data?.result?.applyStartDtm || 0),
    dayjs.unix(event1.data?.result?.applyEndDtm || 0),
  );

  /**
   * event2
   */
  const event2Queries = usePromotionQuery(EVENT2_PROMO_ID);
  const event2 = event2Queries.useGetPromotionInfo();
  const isEvent2ApplicationPeriod = dayjs().isBetween(
    dayjs.unix(event2.data?.result?.applyStartDtm || 0),
    dayjs.unix(event2.data?.result?.applyEndDtm || 0),
  );

  const isAllEventApplicationEnded = !isEvent1ApplicationPeriod && !isEvent2ApplicationPeriod;

  useEffect(() => {
    postMessage.logAnalyticsEvent({
      eventName: 'promo_view',
      params: { promo_id: PROMO_ID },
    });
  }, []);

  /**
   * Reload after the period has ended
   */
  useEffect(() => {
    const interval = setInterval(() => {
      const event1Data = event1.data?.result;
      const event2Data = event2.data?.result;
      let shouldReload = false;

      if (isEvent1ApplicationPeriod && event1Data?.applyStartDtm && event1Data?.applyEndDtm) {
        const isInPeriod = dayjs().isBetween(
          dayjs.unix(event1Data.applyStartDtm),
          dayjs.unix(event1Data.applyEndDtm),
        );
        shouldReload = !isInPeriod;
      }
      if (isEvent2ApplicationPeriod && event2Data?.applyStartDtm && event2Data?.applyEndDtm) {
        const isInPeriod = dayjs().isBetween(
          dayjs.unix(event2Data.applyStartDtm),
          dayjs.unix(event2Data.applyEndDtm),
        );
        shouldReload = !isInPeriod;
      }
      shouldReload && eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [isEvent1ApplicationPeriod, isEvent2ApplicationPeriod, event1, event2]);

  /**
   * invitation code
   */
  const myCode = useGetMyInviteCode(isLogin);
  const myInviteCode = myCode.data?.result?.inviteCd || '';

  const handleClickCopy = () => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    if (isAllEventApplicationEnded) {
      return openPromotionEnded();
    }

    copyToClipboard(myInviteCode);
    openToSnackbar('추천코드가 복사되었어요');
  };

  const handleClickShare = () => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    if (isAllEventApplicationEnded) {
      return openPromotionEnded();
    }
    copyToClipboard(myInviteCode);
    openShareSheet({
      message: [
        '[총 300만원 상당의 경품 러쉬]',
        '🎉 친구초대하고 상품권, 스타벅스 받아가세요!',
        '',
        '▼ 친구랑 함께 경품받기  ▼',
        `https://abr.ge/2a3907?cd=${myInviteCode}`,
        `추천코드: ${myInviteCode}`,
        '',
        '✅이벤트 페이지에서 추천코드를 입력해주세요.',
      ].join('\n'),
    });
  };

  const handleClickEvent1Share = () => {
    postMessage.logAnalyticsEvent({
      eventName: 'invite_click_sharemycode',
      params: {
        user_referral_code: myInviteCode,
        page_url: PAGE_URL,
        promo_id: PROMO_ID,
      },
    });
    postMessage.logAnalyticsEvent({
      eventName: 'promo_share_button',
      params: { promo_id: PROMO_ID, button_type: 'inpage' },
    });
    handleClickShare();
  };

  const handleClickBottomShare = () => {
    postMessage.logAnalyticsEvent({
      eventName: 'invite_click_sharemycode',
      params: {
        user_referral_code: myInviteCode,
        page_url: PAGE_URL,
        promo_id: PROMO_ID,
      },
    });
    postMessage.logAnalyticsEvent({
      eventName: 'promo_share_button',
      params: { promo_id: PROMO_ID, button_type: 'floating' },
    });
    handleClickShare();
  };

  const handleClickBottomWriteCode = () => {
    inputRef.current?.focus({ preventScroll: true });
    containerRef.current?.scrollTo({
      top: inviContainerRef.current?.offsetTop,
      behavior: 'smooth',
    });
  };

  const handleClickInvitationCopy = () => {
    postMessage.logAnalyticsEvent({
      eventName: 'invite_click_copymycode',
      params: {
        user_referral_code: myInviteCode,
        page_url: PAGE_URL,
        promo_id: PROMO_ID,
      },
    });
    postMessage.logAnalyticsEvent({
      eventName: 'user_referral_code',
      params: { page_url: PAGE_URL, promo_id: PROMO_ID },
    });
    handleClickCopy();
  };

  const handleClickInvitationSubmit = (inviteCode: string) => {
    registerInviteCode(inviteCode).then(async res => {
      if (res.code === '000000') {
        logAnalyticsEvent({
          eventName: 'invite_view_referrercomplete_popup',
          params: {
            user_referral_code: myInviteCode,
            page_url: PAGE_URL,
            promo_id: PROMO_ID,
          },
        });
        await openInviteCodeRegistered();
        eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
        containerRef.current?.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
      } else {
        const errorMsg = res.messages.at(0);
        openToSnackbar(errorMsg);
        logAnalyticsEvent({
          eventName: 'invite_view_referrer_failure_popup',
          params: {
            page_url: PAGE_URL,
            promo_id: PROMO_ID,
            failure_reason: errorMsg,
          },
        });
      }
    });
  };

  const handleClickBack = () => {
    navigate(-1);
  };

  return (
    <S.Container ref={containerRef}>
      <BannerTop />
      {!event1.isLoading && (
        <Event1
          promotionInfo={event1.data.result}
          isApplicationPeriod={isEvent1ApplicationPeriod}
          isLogin={isLogin}
          onClickShare={handleClickEvent1Share}
        />
      )}
      {!event2.isLoading && (
        <Event2
          promotionInfo={event2.data.result}
          isLogin={isLogin}
          isApplicationPeriod={isEvent2ApplicationPeriod}
        />
      )}
      <Description />
      {!event1.isLoading && !event2.isLoading && (
        <Invitation
          isLogin={isLogin}
          showCover={isAllEventApplicationEnded}
          myInviteCode={myInviteCode}
          inputRef={inputRef}
          containerRef={inviContainerRef}
          onClickCopy={handleClickInvitationCopy}
          onClickSubmit={handleClickInvitationSubmit}
        />
      )}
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
          onClick={handleClickBottomWriteCode}
          disabled={isAllEventApplicationEnded}>
          추천코드 입력하기
        </S.CustomEventUBtn>
        <S.CustomEventUBtn
          buttontype="primaryFilled"
          fullWidth
          onClick={handleClickBottomShare}
          disabled={isAllEventApplicationEnded}>
          친구 초대하기
        </S.CustomEventUBtn>
      </S.FixedBottom>
    </S.Container>
  );
};

export default InviteFriend2508Page;
