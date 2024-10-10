import { keyframes, styled } from '@mui/material';
import React from 'react';
import Lottie from 'lottie-react';
import blueCardLottie from 'assets/lotties/feed_blue_card.json';
import mintCardLottie from 'assets/lotties/feed_mint_card.json';
import pinkCardLottie from 'assets/lotties/feed_pink_card.json';
import { RandomColor } from '../../../types/feed';
import pointStarImg from 'assets/images/pages/feed/point_star.png';

interface randomProps {
  color: RandomColor;
  point: number;
}

const moveUpDown = keyframes`
  0%, 10% { transform: translateY(0); }
  25% { transform: translateY(2.5px); }
  40%, 60% { transform: translateY(5px); }
  75% { transform: translateY(2.5px); }
  90%, 100% { transform: translateY(0); }
`;

const LottieCardContainer = styled('div')<{ borderColors: string[] }>(({ borderColors }) => ({
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: '100%',
  background: `linear-gradient(to bottom right, ${borderColors[0]}, ${borderColors[1]}, ${borderColors[0]})`,
}));
const BorderContainer = styled('div')({
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: 'calc(100vw - 22px)',
  height: 'calc((100vw - 16px) * 10 / 9 + 94px)',
  borderRadius: '20px',
  overflow: 'hidden',
});
const PointWrapper = styled('div')({
  position: 'absolute',
  top: '32px',
  display: 'flex',
  alignItems: 'center',
  height: '75px',
  textShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)',
  zIndex: 1,
  animation: `${moveUpDown} 1s linear infinite`,
});
const Point = styled('span')({
  margin: '0 20px',
  fontFamily: 'Roboto',
  fontSize: '64px',
  fontWeight: 700,
  color: 'white',
});
const StarImg = styled('img')({
  width: '30px',
  height: '30px',
  filter: 'drop-shadow(0px 4px 4px rgba(0, 0, 0, 0.25))',
});
const BackgroundLottie = styled(Lottie)({
  transform: `scale(1.45)`,
});

const colorPalette = {
  blue: { borderColor1: '#9747FF', borderColor2: '#00A3FF', lottie: blueCardLottie },
  mint: { borderColor1: '#00C0B5', borderColor2: '#7910E1', lottie: mintCardLottie },
  pink: { borderColor1: '#EF50A7', borderColor2: '#F9C200', lottie: pinkCardLottie },
};

const LottieHiddenCard = ({ color, point }: randomProps) => {
  return (
    <LottieCardContainer
      borderColors={[colorPalette[color].borderColor1, colorPalette[color].borderColor2]}>
      <BorderContainer>
        <PointWrapper>
          <StarImg src={pointStarImg} alt={'별'} />
          <Point>{point}P</Point>
          <StarImg src={pointStarImg} alt={'별'} />
        </PointWrapper>
        <BackgroundLottie animationData={colorPalette[color].lottie} loop={true} />
      </BorderContainer>
    </LottieCardContainer>
  );
};

export default LottieHiddenCard;
