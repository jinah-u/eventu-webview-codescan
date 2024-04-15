import { Card, CardContent, CardProps, styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import dayjs from 'dayjs';
import defaultCardImg from 'assets/images/card/default_event_card.png';
import dateTimeUtils from 'utils/dateTimeUtils';

interface PointCardProps extends CardProps {
  title: string;
  description: string;
  endDt: dayjs.Dayjs;
  nesesaryPoint: number;
  numberOfApplied: number;
  numberOfWinners: number;
  image?: string;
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
  borderRadius: 20,
  width: 'fit-content',
  margin: 8,
  padding: '4px 8px',
}));
const PointCardImg = styled('div')<{ backgroundImg: string }>(({ theme, backgroundImg }) => ({
  borderRadius: '20px',
  minWidth: 280,
  minHeight: 156,
  width: '100%',
  background: `center / cover no-repeat url(${backgroundImg})`,
}));
const PointCardBottomBox = styled('div')({ display: 'flex', flexDirection: 'column', gap: '6px' });
const PointCardBotTopBox = styled('div')({ display: 'flex', justifyContent: 'space-between' });
const PointCardBotBottomBox = styled('div')({ display: 'flex', gap: '8px' });
const NesesaryPointDisplay = styled('span')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: theme.palette.brand50.main,
  padding: '5px 12px',
  borderRadius: '16px',
}));
const PointCard = ({
  title,
  image = defaultCardImg,
  description,
  endDt,
  nesesaryPoint,
  numberOfWinners,
  numberOfApplied,
  ...props
}: PointCardProps) => {
  const indicatorGenerator = (numberOfWinners: number) => {
    return numberOfWinners > 0 ? `${numberOfWinners}명` : '100%';
  };
  return (
    <Card {...props}>
      <PointCardContent>
        <EventUTypography typographyKey="body1M">{title}</EventUTypography>
        <PointCardImg backgroundImg={image}>
          <ImgIndicator>{indicatorGenerator(numberOfWinners)} 당첨</ImgIndicator>
        </PointCardImg>
        <PointCardBottomBox>
          <PointCardBotTopBox>
            <EventUTypography typographyKey="number6">
              {dateTimeUtils.luckyPrizeDateCalculation(dayjs(endDt))}
            </EventUTypography>
            <NesesaryPointDisplay>
              <EventUTypography typographyKey="body2B" colorKey="white">
                {nesesaryPoint.toLocaleString()}P
              </EventUTypography>
            </NesesaryPointDisplay>
          </PointCardBotTopBox>
          <PointCardBotBottomBox>
            {numberOfWinners > 0 && (
              <EventUTypography typographyKey="body3" colorKey="black40">
                {numberOfApplied.toLocaleString()}회 응모
              </EventUTypography>
            )}
          </PointCardBotBottomBox>
        </PointCardBottomBox>
      </PointCardContent>
    </Card>
  );
};
export default PointCard;
