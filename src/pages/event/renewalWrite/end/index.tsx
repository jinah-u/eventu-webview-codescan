import { useEffect, useMemo } from 'react';
import EventUTypography from '../../../../components/typography/EventUTypography';
import { FooterContainer, End } from '../event.write.style';
import { EventUBtn } from '../../../../components';

import CoinWithHand from 'assets/images/pages/event/img_give_point.png';
import Background from 'assets/images/pages/event/img_bg_party_gradient.png';
import usePrompt from 'hooks/usePrompt';
import useEventWrite from '../hook/useEventWrite';
import memberStore from 'stores/member.store';
import { useCheckSession } from 'queries/useMemberQuery';
import { usePostMessage } from 'hooks';

const EventWriteEnd = () => {
  const {
    msgService,
    navigate,
    eventId,
    type,
    modal: { openFirstEventWrite, openWeekendEventWrite },
    squeezePage,
  } = useEventWrite();

  const { nickname, setMyProfile } = memberStore();
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const checkSession = useCheckSession(true);

  const writeNickname = useMemo(() => nickname || '', [nickname]);

  // 2. usePrompt 설정
  const { disabledBlock } = usePrompt({
    when: true,
    showModal: false, // 제스처 시 모달 띄우지 않음
    confirmCallback: async () => {},
  });

  // 데이터 로깅 및 세션 체크
  useEffect(() => {
    // 진입 시 히스토리 정리 (이전 단계들 삭제)
    squeezePage({ startUri: '/event/write/entry', endUri: `/event/0/write/step4` });

    logAnalyticsEvent({ eventName: 'complete_regist_event', params: { event_id: eventId } });
  }, []);

  useEffect(() => {
    if (checkSession.data?.result && nickname === '') {
      setMyProfile(checkSession.data.result);
    }
  }, [checkSession, nickname]);

  // 3. 확인 버튼 핸들러
  const handleConfirmClick = async () => {
    // 이동 전 차단 해제
    disabledBlock();

    if (type === 'first') {
      const isConfirm = await openFirstEventWrite();
      if (isConfirm) {
        navigate(`/event/${eventId}`, { replace: true });
      }
    } else if (type === 'weekend') {
      const isConfirm = await openWeekendEventWrite();
      if (isConfirm) {
        navigate(`/event/${eventId}`, { replace: true });
      } else {
      }
    } else {
      navigate(`/event/${eventId}`, { replace: true });
    }
  };

  return (
    <End.PageContainer>
      <div style={{ position: 'relative', width: '100%' }}>
        <End.BackgroundContainer src={Background} alt="" />
        <End.TextContainer>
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
        </End.TextContainer>
      </div>
      <End.ImageContainer>
        <img src={CoinWithHand} alt="이벤트 등록 완료" width={240} height={240} />
      </End.ImageContainer>
      <FooterContainer>
        <EventUBtn buttontype="primaryFilled" fullWidth onClick={handleConfirmClick}>
          이벤트 확인하기
        </EventUBtn>
      </FooterContainer>
    </End.PageContainer>
  );
};

export default EventWriteEnd;
