import Lottie from 'lottie-react';
import heartOffLottie from 'assets/lotties/event-detail-heart-off.json';
import heartOnLottie from 'assets/lotties/event-detail-heart-on.json';
import heartOnEffectLottie from 'assets/lotties/event-detail-heart-on-effect.json';
import styled from '@emotion/styled';

const LottieWrapper = styled('span')`
  position: relative;
`;
const EffectWrapper = styled(`span`)`
  position: absolute;
  top: -10px;
`;

interface EventDetailHeartLottieProps {
  isPressed?: boolean;
}
const EventDetailHeartLottie = ({ isPressed }: EventDetailHeartLottieProps) => {
  return (
    <LottieWrapper>
      {isPressed && (
        <>
          <EffectWrapper>
            <Lottie animationData={heartOnEffectLottie} loop={false} />
          </EffectWrapper>
          <Lottie animationData={heartOnLottie} loop={false} />
        </>
      )}
      {!isPressed && <Lottie animationData={heartOffLottie} loop={false} />}
    </LottieWrapper>
  );
};

export default EventDetailHeartLottie;
