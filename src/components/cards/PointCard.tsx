import { Card, CardContent, CardProps, styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import dayjs from 'dayjs';
import defaultCardImg from 'assets/images/card/default_event_card.png';
import { useEffect, useState } from 'react';

interface PointCardProps extends CardProps {
  title: string;
  description: string;
  endDt: dayjs.Dayjs;
  nesesaryPoint: number;
  numberOfApplied: number;
  numberOfWinners: number;
  image?: string;
  is100Winning?: boolean;
}
const PointCardContent = styled(CardContent)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
}));
const ImgIndicator = styled('div')(({ theme }) => ({
  ...theme.typography.descriptionB,
  color: theme.palette.common.white,
  background: 'rgba(0,0,0,0.6)',
  borderRadius: '10px',
  width: 'fit-content',
  margin: 8,
  padding: '4px 8px',
}));

const PointCardWarpper = styled(Card)`
  padding: 20px;
`;

const PointCardImg = styled('div')<{ backgroundImg: string }>(({ theme, backgroundImg }) => ({
  borderRadius: '20px',
  minWidth: 280,
  minHeight: 156,
  width: '100%',
  background: `center / cover no-repeat url(${backgroundImg})`,
}));
const PointCardBottomBox = styled('div')({ display: 'flex', flexDirection: 'column', gap: '2px' });
const PointCardBotTopBox = styled('div')({ display: 'flex', justifyContent: 'space-between' });
const PointCardBotBottomBox = styled('div')({ display: 'flex', gap: '8px' });
const NesesaryPointDisplay = styled('span')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: theme.palette.brand50.main,
  padding: '5px 16px',
  borderRadius: '50px',
}));

const CountdownContainer = styled('span')({
  textAlign: 'center',
  justifyContent: 'center',
  gap: 6,
});

const CoutdownTimeWrapper = styled(EventUTypography)`
  display: flex;
  flex-direction: row;
  gap: 6px;
  justify-content: space-between;
`;

interface CountdownProps {
  endDt: dayjs.Dayjs;
  onFinish?: () => void;
}

const Countdown = ({ endDt, onFinish }: CountdownProps) => {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const calcTime = (interval: NodeJS.Timeout) => {
    const now = dayjs();
    const diff = endDt.diff(now);

    if (diff <= 0) {
      clearInterval(interval);
      onFinish && onFinish();
      setCountdown({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      });
    } else {
      const duration = dayjs.duration(diff);
      const totalHours = Math.floor(duration.asHours());
      setCountdown({
        days: Math.floor(totalHours / 24),
        hours: totalHours % 24,
        minutes: duration.minutes(),
        seconds: duration.seconds(),
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      calcTime(interval);
    }, 1000);

    calcTime(interval);

    return () => {
      clearInterval(interval);
    };
  }, [endDt, onFinish]);

  return (
    <CountdownContainer>
      <CoutdownTimeWrapper typographyKey="number6">
        {countdown.days > 0 ? (
          <span>D-{countdown.days}</span>
        ) : (
          <span>
            {String(countdown.hours).padStart(2, '0')} :{' '}
            {String(countdown.minutes).padStart(2, '0')} :{' '}
            {String(countdown.seconds).padStart(2, '0')}
          </span>
        )}
      </CoutdownTimeWrapper>
    </CountdownContainer>
  );
};

const PointCard = ({
  title,
  image = defaultCardImg,
  description,
  endDt,
  nesesaryPoint,
  numberOfWinners,
  numberOfApplied,
  is100Winning,
  ...props
}: PointCardProps) => {
  const indicatorGenerator = (numberOfWinners: number) => {
    if (is100Winning) return '100%';
    return numberOfWinners > 0 ? `${numberOfWinners}명` : '100%';
  };
  return (
    <PointCardWarpper {...props}>
      <PointCardContent>
        <EventUTypography typographyKey="body1M">{title}</EventUTypography>
        <PointCardImg backgroundImg={image}>
          <ImgIndicator>{indicatorGenerator(numberOfWinners)} 당첨</ImgIndicator>
        </PointCardImg>
        <PointCardBottomBox>
          <PointCardBotTopBox>
            <Countdown endDt={endDt} />
            <NesesaryPointDisplay>
              <EventUTypography typographyKey="body2B" colorKey="white">
                {nesesaryPoint.toLocaleString()}P
              </EventUTypography>
            </NesesaryPointDisplay>
          </PointCardBotTopBox>
          <PointCardBotBottomBox>
            {numberOfApplied > 0 && (
              <EventUTypography typographyKey="body3" colorKey="black40">
                {numberOfApplied.toLocaleString()}회 응모
              </EventUTypography>
            )}
          </PointCardBotBottomBox>
        </PointCardBottomBox>
      </PointCardContent>
    </PointCardWarpper>
  );
};
export default PointCard;
