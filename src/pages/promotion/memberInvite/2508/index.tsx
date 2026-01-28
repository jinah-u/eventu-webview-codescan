import * as S from './index.style';
import { useEffect, useRef } from 'react';
import BannerTop from './BannerTop';
import Description from './Description';
import { ReactComponent as LeftArrow } from 'assets/icons/secondary_ico_left_arrow.svg';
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
import { EVENT1_PROMO_ID, EVENT2_PROMO_ID, PROMO_ID } from './constant';

/* 2025년 8월 ~ing */
const InviteFriend2508Page = () => {
  const msgService = new PostMessageService();
  const containerRef = useRef<HTMLDivElement>(null);
  const inviContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const navigate = useCustomNavigate();
  const openToSnackbar = snackbarStore(state => state.openToSnackbar);
  const { shareSheet: openShareSheet } = usePostMessage(msgService);
  const { openPromotionEnded, openInviteCodeRegistered } = usePromotionModal(msgService);
  const { mutateAsync: registerInviteCode } = useRegisterInviteCode();
  const { setUserProperty, logAnalyticsEvent } = usePostMessage(msgService);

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
    logAnalyticsEvent({
      eventName: 'view_promotion',
      params: { promotion_id: PROMO_ID },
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

  useEffect(() => {
    setUserProperty({ key: 'invite_users', value: myCode.data?.result?.inviteCnt || 0 });
  }, [myCode.data]);

  const handleClickCopy = () => {
    if (!isLogin) {
      return navigate('/loginBridge');
    }
    if (isAllEventApplicationEnded) {
      return openPromotionEnded();
    }

    copyToClipboard(myInviteCode);
    openToSnackbar('추천코드가 복사되었어요');

    logAnalyticsEvent({ eventName: 'complete_copy_invitecode' });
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
        `[🧑‍🤝‍🧑친구 초대 이벤트]`,
        `이벤트U에서 친구와 함께 특별한 경품을 받아보세요🎁`,
        ``,
        `▼친구와 함께 경품 받기▼`,
        `https://abr.ge/amuev40?cd=${myInviteCode}`,
        ``,
        `추천코드: ${myInviteCode}`,
        `✅이벤트 페이지에서 추천코드를 입력해주세요.`,
      ].join('\n'),
    });
  };

  const handleClickEvent1Share = () => {
    logAnalyticsEvent({
      eventName: 'click_share',
      params: { promotion_id: PROMO_ID },
    });
    handleClickShare();
  };

  const handleClickBottomShare = () => {
    logAnalyticsEvent({
      eventName: 'click_share',
      params: { promotion_id: PROMO_ID },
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
    handleClickCopy();
  };

  const handleClickInvitationSubmit = (inviteCode: string) => {
    registerInviteCode(inviteCode).then(async res => {
      if (res.code === '000000') {
        await openInviteCodeRegistered();
        eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
        containerRef.current?.scrollTo({
          top: 0,
          behavior: 'smooth',
        });

        logAnalyticsEvent({ eventName: 'complete_apply_invitecode' });
      } else {
        const errorMsg = res.messages.at(0);
        openToSnackbar(errorMsg);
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
          <LeftArrow width={32} height={32} />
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
