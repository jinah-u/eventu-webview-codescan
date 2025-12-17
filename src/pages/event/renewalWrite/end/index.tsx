import EventUTypography from '../../../../components/typography/EventUTypography';
import { FooterContainer, End } from '../event.write.style';
import { EventUBtn } from '../../../../components';

import CoinWithHand from 'assets/images/pages/event/img_give_point.png';
import Background from 'assets/images/pages/event/img_bg_party_gradient.png';
import { useWriteEnd } from '../hook/useEventWrite';

const EventWriteEnd = () => {
  const { writeNickname, handleEventConfirmBtn } = useWriteEnd();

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
        <EventUBtn buttontype="primaryFilled" fullWidth onClick={handleEventConfirmBtn}>
          이벤트 확인하기
        </EventUBtn>
      </FooterContainer>
    </End.PageContainer>
  );
};

export default EventWriteEnd;
