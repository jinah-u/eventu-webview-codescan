import { useEffect, useState } from 'react';
import { Box, styled } from '@mui/material';

interface TooltipInterface {
  message: string;
  top?: string;
  left?: string;
  right?: string;
  tooltipType: string;
  expireType?: 'midnight' | 'scheduled' | 'oneTime' | 'persistent';
  backgroundColor?: string;
  padding?: string;
}

interface TooltipStyleProps {
  top?: string;
  left?: string;
  right?: string;
  backgroundColor?: string;
  padding?: string;
}

const TooltipContainer = styled(Box)<TooltipStyleProps>(
  ({ theme, top = '0', left, right, backgroundColor, padding }) => ({
    padding: padding || '15px',
    gridTemplateColumns: '20px auto 16px',
    alignItems: 'center',
    gap: '10px',
    background: backgroundColor || theme.palette.brand50.main,
    color: theme.palette.white.main,
    fontWeight: 700,
    fontSize: '12px',
    borderRadius: '100px',
    position: 'absolute',
    top: top,
    ...(left !== undefined && { left: left }),
    ...(right !== undefined && { right: right }),
    '&::after': {
      content: '""',
      position: 'absolute',
      bottom: '-5px',
      right: 'calc(50% - 5px)',
      width: '15px',
      height: '15px',
      backgroundColor: backgroundColor || theme.palette.brand50.main,
      transform: 'rotate(45deg)',
      borderRadius: '4px',
    },
  }),
);

const Tooltip = ({
  message,
  top,
  left,
  right,
  expireType,
  tooltipType,
  backgroundColor,
  padding,
}: TooltipInterface) => {
  const [visible, setVisible] = useState(false);

  const STORAGE_KEY = tooltipType;

  // 오늘 자정 시간 계산 함수
  const getMidnight = () => {
    const now = new Date();
    return new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1, // 다음날
      0,
      0,
      0, // 00:00:00 시간
    ).getTime();
  };

  // 데이터 저장 함수
  const saveWithExpiration = () => {
    const item = {
      expiry: getMidnight(),
    };

    switch (expireType) {
      case 'midnight':
        item.expiry = getMidnight();
        break;
      case 'oneTime':
        item.expiry = new Date(
          9999,
          11,
          31, // 만료되지 않는 날짜
          0,
          0,
          0, // 00:00:00 시간
        ).getTime();
        break;
      case 'persistent':
      case 'scheduled':
      default:
        item.expiry = 0; // 만료되지 않음
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(item));
  };

  const checkExpirationAndShow = () => {
    const tooltipData = localStorage.getItem(STORAGE_KEY);

    // 데이터가 없으면 저장하고 툴팁 표시
    if (!tooltipData) {
      setVisible(true);
      saveWithExpiration();
      return;
    }

    // 데이터가 있으면 만료 여부 확인
    const item = JSON.parse(tooltipData);
    const now = new Date().getTime();

    // expireType이 'oneTime'이 아니고 만료된 경우
    if (expireType !== 'oneTime' && now > item.expiry) {
      // 만료된 데이터 삭제
      localStorage.removeItem(STORAGE_KEY);
      setVisible(true);
    } else if (expireType === 'oneTime' && item.expiry && now < item.expiry) {
      // oneTime이고 아직 만료되지 않은 경우, 툴팁을 표시하지 않음
      setVisible(false);
    } else if (expireType === 'oneTime' && !item.expiry) {
      // oneTime이고 expiry가 0인 경우 (아직 한번도 안 본 경우)
      setVisible(true);
      saveWithExpiration(); // 본 것으로 기록
    } else {
      // 그 외의 경우 (persistent, scheduled, 또는 midnight이면서 만료되지 않은 경우)
      setVisible(false); // 툴팁을 표시하지 않음 (이미 봤거나, 스케줄되지 않았거나 등)
    }
  };

  useEffect(() => {
    checkExpirationAndShow();
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <TooltipContainer
      top={top}
      left={left}
      right={right}
      backgroundColor={backgroundColor}
      padding={padding}>
      <div className="tooltip-content">{message}</div>
    </TooltipContainer>
  );
};

export default Tooltip;
