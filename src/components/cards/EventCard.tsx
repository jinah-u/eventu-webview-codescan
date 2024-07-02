import { Box, Card, CardContent, CardMedia, CardProps, Typography, styled } from '@mui/material';
import { EventUChip, EventUTypography } from 'components';
import dayjs from 'dayjs';
import { dateTimeUtils } from 'utils';
import defaultCardImg from 'assets/images/card/default_event_card.png';
import { eventStore } from 'stores';

export interface EventCardType {
  eventNm: string;
  participants: number;
  eventEndDt: dayjs.Dayjs;
  eventApplyType: number;
  eventContent?: string;
  prizeList: string[];
  image?: string;
}
export interface EventCardProps extends CardProps {
  eventNm: string;
  participants: number;
  eventEndDt: dayjs.Dayjs;
  eventApplyType: number;
  eventContent?: string;
  prizeList: string[];
  image?: string;
}
const EventCardImg = styled(CardMedia)({});
const DescBox = styled(Box)({
  display: 'grid',
  gap: '6px',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
});
const DescBottomBox = styled(Box)({
  display: 'flex',
  justifyContent: 'left',
  gap: '8px',
});
const EventChipsList = styled(Box)({
  display: 'flex',
  gap: '8px',
  overflowX: 'scroll',
  scrollbarWidth: 'none',
  webkitScrollbar: 'none',
});
const EventCardContent = styled(CardContent)({
  display: 'grid',
  gap: '12px',
});
const EventCardTitle = styled(Typography)(() => ({
  width: '100%',
  textOverflow: 'ellipsis',
  overflow: 'hidden',
  wordBreak: 'break-word',
  display: '-webkit-box',
  lineClamp: 2,
  boxOrient: 'vertical',
  '-webkit-line-clamp': 2,
  '-webkit-box-orient': 'vertical',
}));
const EventCard = ({
  image = defaultCardImg,
  eventNm,
  participants = 0,
  eventEndDt = dayjs.unix(0),
  eventContent,
  prizeList = [],
  eventApplyType,
  ...props
}: EventCardProps) => {
  const { applyPlatforms, applyTypes } = eventStore();

  const applyTypeLabel = applyTypes.find(t => t.value === eventApplyType)?.label;

  return (
    <Card {...props}>
      <EventCardContent>
        <EventCardImg src={image} />
        <DescBox>
          <EventChipsList>
            {prizeList.map((prize, idx) => (
              <EventUChip key={idx} label={prize} chiptype="filled" />
            ))}
            {!!applyTypeLabel && <EventUChip label={applyTypeLabel} chiptype="filled" />}
          </EventChipsList>
          <EventCardTitle variant="body1M">{eventNm}</EventCardTitle>
          <DescBottomBox>
            <EventUTypography typographyKey="body3M" colorKey="brand50">
              {dateTimeUtils.eventEndDateCalculation(eventEndDt)}
            </EventUTypography>
            <EventUTypography typographyKey="body3" colorKey="black40">
              {participants}명 참여중
            </EventUTypography>
          </DescBottomBox>
        </DescBox>
      </EventCardContent>
    </Card>
  );
};
export default EventCard;
