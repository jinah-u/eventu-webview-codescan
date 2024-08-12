import { styled } from '@mui/material';
import React from 'react';
import blueCardImg from 'assets/images/card/blue_hidden_card.png';
import mintCardImg from 'assets/images/card/mint_hidden_card.png';
import pinkCardImg from 'assets/images/card/pink_hidden_card.png';
import QuestionMarkLottie from 'assets/lotties/feed_question mark.json';
import Lottie from 'lottie-react';
import { RandomColor } from '../../../types/feed';

interface randomProps {
  color: RandomColor;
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
const QuestionLottie = styled(Lottie)({
  position: 'absolute',
  width: 'calc((100vw - 16px) / 2)',
  height: 'calc((100vw - 16px) / 2)',
  zIndex: 1,
});

const colorPalette = {
  blue: blueCardImg,
  mint: mintCardImg,
  pink: pinkCardImg,
};

const DefaultHiddenCard = ({ color }: randomProps) => {
  return (
    <DefaultCardContainer>
      <QuestionLottie animationData={QuestionMarkLottie} loop={true} />
      <BackgroundImg src={colorPalette[color]} alt={'히든카드'} />
    </DefaultCardContainer>
  );
};

export default DefaultHiddenCard;
