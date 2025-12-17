import beforeBack from 'assets/images/card/hidden_card_background_before.png';
import { FlipCardComponentProps } from './type';

import { ReactComponent as QIcon } from 'assets/icons/ico_hidden_card_q.svg';
import { ReactComponent as Coin1 } from 'assets/icons/ico_hidden_card_coin.svg';
import { css, keyframes, styled } from '@mui/material';
export const SvgQIcon = QIcon;
export const SvgCoin1 = Coin1;

export const glareAnimation = keyframes`
  0% {
    transform: translateX(-100%) translateY(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) translateY(100%) rotate(45deg);
  }
`;

export const pulse = keyframes`
0% {
    background-color: rgba(0, 0, 0, 0);
  }
  50% {
    background-color: rgba(0, 0, 0, 0.5);
  }
  100% {
    background-color: rgba(0, 0, 0, 0);
  }
`;

export const CardWrapper = styled('div')`
  width: 100%;
  height: 100%;
  background: center / contain url(${beforeBack}) no-repeat;
`;

export const OpacityAnimation = styled('div')<FlipCardComponentProps>`
  width: 100%;
  height: 100%;
  background: black;
  align-items: center;
  ${props =>
    !props.isFlipped &&
    css`
      animation: ${pulse} 2s ease-in-out infinite;
    `}
`;

export const CardContainer = styled('div')<FlipCardComponentProps>`
  perspective: 1000px;
  opacity: 1;
  --flip-duration: 2s;
  border-radius: 19px;
  transition: box-shadow 2s ease 1.5s;
  transform-style: preserve-3d;
  transform: translateZ(0);
  ${props =>
    props.isFlipped &&
    css`
      box-shadow:
        0 0 15px rgba(255, 255, 255, 0.7),
        0 0 30px 10px rgba(216, 158, 255, 1),
        0 0 60px 20px rgba(216, 158, 255, 0.5);
    `}
`;

export const FlipCardInner = styled('div')<FlipCardComponentProps>`
  width: 100%;
  height: 100%;
  transition: transform var(--flip-duration) ease-in-out;
  transform-style: preserve-3d;
  border-radius: 19px;
  display: flex;
  justify-content: center;
  z-index: 1;
  -webkit-transform: translateZ(0);
  transform: translateZ(0);
  ${props =>
    props.isFlipped &&
    css`
      -webkit-transform: rotateY(-900deg) translateZ(0);
      transform: rotateY(-900deg) translateZ(0);
    `}
`;

export const CardFront = styled('div')<FlipCardComponentProps>`
  position: absolute;
  min-width: 165px;
  aspect-ratio: 214/295;
  border-radius: 19px;
  border: 10px solid white;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  color: white;
  font-family: 'Noto Sans KR;
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  padding: 38px 19px 31px 19px;
  overflow: hidden;
  background: linear-gradient(180deg, #4813b8, #8933e6);
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 200%;

    background: linear-gradient(
      to right,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.6) 50%,
      rgba(255, 255, 255, 0) 100%
    );

    transform: translateX(-100%) translateY(-100%) rotate(45deg);
    ${props =>
      !props.isFlipped &&
      css`
        animation: ${glareAnimation} 1.5s infinite linear;
      `}
  }
`;

// Back Card Specific Styling
export const CardBack = styled('div')`
  position: absolute;
  min-width: 165px;
  aspect-ratio: 214/295;
  border-radius: 19px;
  border: 10px solid white;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  color: white;
  font-family: 'Noto Sans KR;
  font-size: 14px;
  font-weight: 500;
  line-height: 18px;
  padding: 38px 19px 31px 19px;

  background: white;
  color: black;
  transform: rotateY(180deg);
  border: 10px solid #4311b4;
  padding: 18px 53px 32px 53px;
`;

export const CardTitleContainer = styled('div')`
  padding-top: 22px;
  padding-bottom: 22px;
`;
