import { styled } from '@mui/material/styles';
import eventAdPointIcon from 'assets/images/pages/event/event_ad_point_icon.png';
import { useEffect, useState } from 'react';

const S = {
  BannerContainer: styled(`div`)(() => ({
    width: '100%',
    maxWidth: 430,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'fixed',
    top: 0,
    zIndex: 2000,
    pointerEvents: 'none',
    backgroundColor: 'rgba(0,0,0,0)',
    background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0) 100%)',
    height: '118px', // 딤 처리가 적용될 높이 (배너 위치인 54px + 배너 높이 64px 고려)
    opacity: 0,
    transition: 'opacity 0.8s ease',
  })),

  BannerContent: styled(`div`)(() => ({
    width: '100%',
    margin: '0 20px',
    height: 'auto',
    overflow: 'hidden',
    padding: 12,
    borderRadius: 12,
    gap: 10,
    backgroundColor: '#FFFFFF',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    transform: 'translateY(-100%)',
    transition: 'transform 0.8s ease',
  })),

  BannerTitle: styled(`div`)(({ theme }) => ({
    ...theme.typography.body2B,
    color: theme.palette.black90.main,
    textAlign: 'left',
    lineHeight: '24px',
  })),

  BannerDescription: styled(`div`)(({ theme }) => ({
    ...theme.typography.description,
    color: theme.palette.black50.main,
    textAlign: 'left',
    lineHeight: '16px',
  })),

  BannerPoint: styled(`div`)(({ theme }) => ({
    display: 'flex',
    padding: '6px 12px',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: theme.palette.brand5.main,
  })),

  BannerPointText: styled(`div`)(({ theme }) => ({
    ...theme.typography.body3M,
    color: theme.palette.brand50.main,
    lineHeight: '18px',
    fontStyle: 'normal',
  })),
};

interface AdEventBannerProps {
  point: number;
}

const AdEventBanner = ({ point }: AdEventBannerProps) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // 0.5초 후 등장
    const showTimeout = setTimeout(() => setVisible(true), 500);

    // 3초 후 사라짐
    const hideTimeout = setTimeout(() => setVisible(false), 3500);

    return () => {
      clearTimeout(showTimeout);
      clearTimeout(hideTimeout);
    };
  }, []);

  const formattedPoint = point.toLocaleString();

  return (
    <S.BannerContainer
      style={{
        opacity: visible ? 1 : 0,
      }}>
      <S.BannerContent
        style={{
          transform: visible ? 'translateY(26px)' : 'translateY(-18px)',
        }}>
        <div>
          <S.BannerTitle>참여하고 특별 포인트를 받으세요!</S.BannerTitle>
          <S.BannerDescription>소진 시 조기 마감</S.BannerDescription>
        </div>
        <S.BannerPoint>
          <img
            src={eventAdPointIcon}
            alt="event ad point icon"
            style={{ width: 13, height: 14, marginRight: 2 }}
          />
          <S.BannerPointText>{formattedPoint}P</S.BannerPointText>
        </S.BannerPoint>
      </S.BannerContent>
    </S.BannerContainer>
  );
};

export default AdEventBanner;
