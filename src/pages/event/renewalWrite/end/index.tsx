import EventUTypography from '../../../../components/typography/EventUTypography';
import { FooterContainer } from '../event.write.style';
import { EventUBtn } from '../../../../components';
import { PostMessageService } from '../../../../services';
import useDetailFormModal from '../hook/useEventWriteModal';
import styled from '@emotion/styled';
import { useEffect, useMemo } from 'react';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useParams } from 'react-router-dom';

import CoinWithHand from 'assets/images/pages/event/img_give_point.png';
import Background from 'assets/images/pages/event/img_bg_party_gradient.png';
import { useCheckSession } from '../../../../queries/useMemberQuery';
import memberStore from '../../../../stores/member.store';
import { usePostMessage } from 'hooks';

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const TextContainer = styled.div`
  position: relative;
  padding-top: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  row-gap: 16px;
  text-align: center;
  z-index: 1;
`;

const ImageContainer = styled.div`
  padding: 80px 0;
  // height: calc(100vh - 208px - 72px);
  display: flex;
  align-items: center;
`;

const BackgroundContainer = styled.img`
  position: absolute;
  top: -34px;
  left: 0;
  width: 100%;
`;

const msgService = new PostMessageService();

const EventWriteEnd = () => {
  const navigate = useCustomNavigate();
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;
  const type = pathParams.type || '';
  const { openFirstEventWrite, openWeekendEventWrite } = useDetailFormModal(msgService);
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const checkSession = useCheckSession(true);

  const { nickname, setMyProfile } = memberStore();

  const writeNickname = useMemo(() => nickname || '', [nickname]);

  const handleEventConfirmBtn = async () => {
    if (type === 'first') {
      logAnalyticsEvent({ eventName: 'event_view_write_popup_doublepoint' });
      const isConfirm = await openFirstEventWrite();
      if (isConfirm) {
        navigate(`/event/${eventId}`, { replace: true });
      }
    } else if (type === 'weekend') {
      logAnalyticsEvent({ eventName: 'event_view_write_popup_weekend' });
      const isConfirm = await openWeekendEventWrite();
      if (isConfirm) {
        navigate(`/event/${eventId}`, { replace: true });
      }
    } else {
      navigate(`/event/${eventId}`, { replace: true });
    }
  };

  const handleSqueezePage = () => {
    // TODO 임시저장 여부 확인
    msgService.postMessage({
      type: 'squeeze-page',
      payload: { startUri: '/event/write/entry', endUri: `/event/0/write/step4` },
    });
  };

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write_complete' });
  }, []);

  useEffect(() => {
    if (checkSession.data?.result && nickname === '') {
      setMyProfile(checkSession.data.result);
    }
  }, [checkSession, nickname]);

  useEffect(() => {
    // 뒤로 가기 방지
    handleSqueezePage();
    // const onReceiveWannaGoBack = async () => {
    //   msgService.postMessage({ type: 'dont-go-back', payload: null });
    // };
    // window.addEventListener('wanna-go-back', onReceiveWannaGoBack);
    // return () => window.removeEventListener('wanna-go-back', onReceiveWannaGoBack);
  }, []);

  return (
    <PageContainer>
      <div style={{ position: 'relative', width: '100%' }}>
        <BackgroundContainer src={Background} alt="" />
        <TextContainer>
          <EventUTypography typographyKey="heading2B">이벤트 등록 완료!</EventUTypography>
          <EventUTypography typographyKey="body1M">
            행복을 나눠준 {writeNickname}님
          </EventUTypography>

          <EventUTypography typographyKey="body1M">
            이벤트 검수 완료 후{' '}
            <EventUTypography typographyKey="body1M" colorKey="brand50" inline>
              +100P
            </EventUTypography>{' '}
            를<br />
            <EventUTypography typographyKey="body1M"> 적립해 드릴 예정이에요</EventUTypography>
          </EventUTypography>
        </TextContainer>
      </div>
      <ImageContainer>
        <img src={CoinWithHand} alt="이벤트 등록 완료" width={240} height={240} />
      </ImageContainer>
      <FooterContainer>
        <EventUBtn buttontype="primaryFilled" fullWidth onClick={handleEventConfirmBtn}>
          이벤트 확인하기
        </EventUBtn>
      </FooterContainer>
    </PageContainer>
  );
};

export default EventWriteEnd;
