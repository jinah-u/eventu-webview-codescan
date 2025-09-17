import { styled } from '@mui/material';
import blueCardImg from 'assets/images/card/hiddencard_blue.png';
import pinkCardImg from 'assets/images/card/hiddencard_pink.png';
import purpleCardImg from 'assets/images/card/hiddencard_purple.png';
import lottieData from 'assets/lotties/hidden-card-video.json';
import Lottie from 'lottie-react';
import { Feed } from 'types';

interface randomProps {
  color: Feed.RandomColor;
}

const DefaultCardContainer = styled('div')({
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: '100%',
});
const BackgroundImg = styled('img')({
  width: '100%',
  height: '100%',
});
const VideoLottie = styled(Lottie)({
  position: 'absolute',
  width: '100%',
  height: '100%',
});
const colorPalette = {
  blue: blueCardImg,
  pink: pinkCardImg,
  purple: purpleCardImg,
};

const VideoHiddenCard = ({ color }: randomProps) => {
  return (
    <DefaultCardContainer>
      <VideoLottie animationData={lottieData} loop={false} />
      <BackgroundImg src={colorPalette[color]} alt="히든카드" />
    </DefaultCardContainer>
  );
};

export default VideoHiddenCard;
