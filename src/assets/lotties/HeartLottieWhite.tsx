import Lottie from 'lottie-react';
import heartOffLottie from 'assets/lotties/event-detail-heart-off-wt.json';
import heartOnLottie from 'assets/lotties/event-detail-heart-on-wt.json';
import heartOnEffectLottie from 'assets/lotties/event-detail-heart-on-effect.json';
import styled from '@emotion/styled';

const S = {
  Wrapper: styled('div')({ position: 'relative' }),
  Heart: {
    OnLottie: styled(Lottie)({}),
    OffLottie: styled(Lottie)({ marginTop: 1 }),
  },
  Effect: {
    Wrapper: styled('span')({
      position: 'absolute',
      width: 50,
      height: 'auto',
      left: -14,
      top: -34,
    }),
    Lottie: styled(Lottie)({}),
  },
};

interface HeartLottieWhiteProps {
  filled?: boolean;
}
const HeartLottieWhite = ({ filled }: HeartLottieWhiteProps) => {
  return (
    <S.Wrapper>
      {filled && (
        <>
          <S.Effect.Wrapper>
            <S.Effect.Lottie animationData={heartOnEffectLottie} loop={false} />
          </S.Effect.Wrapper>
          <S.Heart.OnLottie animationData={heartOnLottie} loop={false} />
        </>
      )}
      {!filled && <S.Heart.OffLottie animationData={heartOffLottie} loop={false} />}
    </S.Wrapper>
  );
};

export default HeartLottieWhite;
