import { Box, Card, CardContent, styled } from '@mui/material';
import EventUChip from 'components/chips/EventUChip';
import EventUTypography from 'components/typography/BasicTypograpy';
import dateTimeUtils from 'utils/dateTimeUtils';
interface EventCardProps {
  image: string;
  eventNm: string;
  paticipants: number;
  eventEndDt: string;
  eventApplyType: number;
  eventContent: string;
  prizeList: string[];
}
const EventCardImg = styled('img')({
  borderRadius: '20px',
});
const DescBox = styled(Box)({
  display: 'grid',
  gap: '6px',
});
const DescBottomBox = styled(Box)({
  display: 'flex',
  justifyContent: 'left',
  gap: '8px',
});
const EventChipsList = styled(Box)({
  display: 'flex',
  gap: '8px',
});
const EventCardContent = styled(CardContent)({
  display: 'grid',
  gap: '12px',
});
const EventCard = ({
  image,
  eventNm,
  paticipants,
  eventEndDt,
  eventContent,
  eventApplyType,
  prizeList,
}: EventCardProps) => {
  return (
    <Card>
      <EventCardContent>
        <EventCardImg src={image} alt={eventContent} />
        <DescBox>
          <EventChipsList>
            {prizeList.map((prize, idx) => (
              <EventUChip key={idx} label={prize} chiptype="filled" />
            ))}
          </EventChipsList>
          <EventUTypography typographyKey="body1M">{eventNm}</EventUTypography>
          <DescBottomBox>
            <EventUTypography typographyKey="body3M" colorKey="brand50">
              D-{dateTimeUtils.calcDDay(eventEndDt)}
            </EventUTypography>
            <EventUTypography typographyKey="body3" colorKey="black40">
              {paticipants}명 참여중
            </EventUTypography>
          </DescBottomBox>
        </DescBox>
      </EventCardContent>
    </Card>
  );
};
export default EventCard;
