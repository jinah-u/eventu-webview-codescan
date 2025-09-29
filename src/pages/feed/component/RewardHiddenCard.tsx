import { keyframes, styled } from '@mui/material';
import Lottie from 'lottie-react';
import rewardLottie from 'assets/lotties/hidden-card-reward.json';
import { Feed } from 'types';
import pointStarImg from 'assets/images/pages/feed/point_star.png';

interface randomProps {
  color: Feed.RandomColor;
  point: number;
}

const moveUpDown = keyframes`
  0%, 10% { transform: translateY(0); }
  25% { transform: translateY(2.5px); }
  40%, 60% { transform: translateY(5px); }
  75% { transform: translateY(2.5px); }
  90%, 100% { transform: translateY(0); }
`;

const Container = styled('div')<{ borderColors: string[] }>(({ borderColors }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: `linear-gradient(to bottom right, ${borderColors[0]}, ${borderColors[1]}, ${borderColors[0]})`,
  width: '100%',
  height: '100%',
}));
const BorderContainer = styled('div')<{ backgroundColor: string }>(({ backgroundColor }) => ({
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: 'calc(100vw - 22px)',
  height: 'calc((100vw - 16px) + 90px)',
  borderRadius: '20px',
  overflow: 'hidden',
  backgroundColor,
}));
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
  transform: `scale(1)`,
});
const colorPalette = {
  blue: {
    borderColor1: 'rgba(151, 71, 255, 1)',
    borderColor2: 'rgba(0, 163, 255, 1)',
    backgroundColor: 'rgba(0, 163, 255, 1)',
  },
  pink: {
    borderColor1: 'rgba(249, 194, 0, 1)',
    borderColor2: 'rgba(239, 80, 167, 1)',
    backgroundColor: 'rgba(239, 80, 167, 1)',
  },
  purple: {
    borderColor1: 'rgba(49, 26, 198, 1)',
    borderColor2: 'rgba(101, 78, 254, 1)',
    backgroundColor: 'rgba(101, 78, 254, 1)',
  },
};

const LottieHiddenCard = ({ color, point }: randomProps) => {
  return (
    <Container borderColors={[colorPalette[color].borderColor1, colorPalette[color].borderColor2]}>
      <BorderContainer backgroundColor={colorPalette[color].backgroundColor}>
        <PointWrapper>
          <StarImg src={pointStarImg} alt={'별'} />
          <Point>{point}P</Point>
          <StarImg src={pointStarImg} alt={'별'} />
        </PointWrapper>
        <BackgroundLottie animationData={rewardLottie} loop={false} />
      </BorderContainer>
    </Container>
  );
};

export default LottieHiddenCard;
