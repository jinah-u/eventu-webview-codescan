import React, { useEffect, useState } from 'react';
import { styled } from '@mui/material';
import { eventUColor } from 'constants/colors';

const DIGIT_HEIGHT = 32; // 숫자 보이는 영역 높이
const SPACING = 8; // 숫자 세로 간격

const RollingWrapper = styled('div')({
  display: 'inline-flex',
  alignItems: 'center',
  overflow: 'hidden',
  lineHeight: 1,
  transform: 'translateY(2px)',
  fontFamily: 'Gmarket Sans TTF',
  fontSize: '22px',
  fontStyle: 'normal',
  fontWeight: 500,
  color: eventUColor.black90,

  '& > span': { transform: 'translateY(2px)' },
});

// 숫자 하나가 보이는 영역
const DigitFrame = styled('div')(({ height }: { height: number }) => ({
  height: `${height}px`,
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
}));

// 0~9까지 숫자 세로 리스트 (실제 animation 적용)
const DigitList = styled('div', {
  shouldForwardProp: prop => prop !== 'yPos' && prop !== 'animate',
})<{ yPos: number; animate: boolean }>(({ yPos, animate }) => ({
  transform: `translateY(-${yPos}px)`,
  transition: animate ? 'transform 2s ease-in-out' : 'none',
  display: 'flex',
  flexDirection: 'column',
}));

// 숫자 하나 아이템
const DigitItem = styled('div')(({ height, spacing }: { height: number; spacing: number }) => ({
  height: `${height}px`,
  marginBottom: `${spacing}px`,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

// 개별 숫자 컴포넌트
const Digit = ({ value }: { value: number }) => {
  const [yPos, setYPos] = useState(0); // 위로 당겨지는 px 크기
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // 첫 렌더 후 애니메이션 활성화 각 숫자 만큼 위로 당겨지는 px 조절
    requestAnimationFrame(() => {
      setAnimate(true);
      setYPos(value * (DIGIT_HEIGHT + SPACING));
    });
  }, [value]);

  return (
    <DigitFrame height={DIGIT_HEIGHT}>
      <DigitList yPos={yPos} animate={animate}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
          <DigitItem key={num} height={DIGIT_HEIGHT} spacing={SPACING}>
            {num}
          </DigitItem>
        ))}
      </DigitList>
    </DigitFrame>
  );
};

const RollingNumber = ({ value }: { value: number }) => {
  const digits = String(value.toLocaleString()).split('');

  return (
    <RollingWrapper>
      {digits.map((char, index) => {
        const isNumber = !isNaN(parseInt(char));

        return isNumber ? (
          <Digit key={`rolling-${index}-${char}`} value={parseInt(char)} />
        ) : (
          <span key={`rolling-${index}-${char}`}>{char}</span>
        );
      })}
    </RollingWrapper>
  );
};

export default RollingNumber;
