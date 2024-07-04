import { Box, Card, CardContent, CardProps, Typography, styled } from '@mui/material';
import { EventUChip, EventUTypography } from 'components';
import dayjs from 'dayjs';
import { dateTimeUtils } from 'utils';
import fallbackCardImg from 'assets/images/card/fallback_event_card.png';
import { eventStore } from 'stores';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { useState } from 'react';

export interface EventCardType {
  eventNm: string;
  participants: number;
  eventEndDt: dayjs.Dayjs;
  eventApplyType: number;
  eventApplyPlatform?: number;
  eventContent?: string;
  prizeList: string[];
  image?: string;
}
export interface EventCardProps extends CardProps {
  eventNm: string;
  participants: number;
  eventEndDt: dayjs.Dayjs;
  eventApplyType: number;
  eventApplyPlatform?: number;
  eventContent?: string;
  prizeList: string[];
  image?: string;
}

const EventCardImg = styled(AspectRatioImage)`
  border-radius: 12px;
`;
const PlatformIconWrapper = styled('div')`
  width: 32px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.palette.black4.main};
  border-radius: 100px;
`;
const PlatformIcon = styled('img')`
  width: 20px;
  height: 20px;
`;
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
  image,
  eventNm,
  participants = 0,
  eventEndDt = dayjs.unix(0),
  eventContent,
  prizeList = [],
  eventApplyType,
  eventApplyPlatform,
  ...props
}: EventCardProps) => {
  const { applyPlatforms, applyTypes } = eventStore();
  const applyTypeLabel = applyTypes.find(t => t.value === eventApplyType)?.label;
  const applyPlatformIconUrl = applyPlatforms.find(t => t.value === eventApplyPlatform)?.iconUrl;

  const [cardImg, setCardImg] = useState(image);

  return (
    <Card {...props}>
      <EventCardContent>
        <EventCardImg
          ratio={{ x: 280, y: 156 }}
          objectFit="cover"
          objectPosition="top"
          src={cardImg}
          onError={() => setCardImg(fallbackCardImg)}
        />
        <DescBox>
          <EventChipsList>
            {!!applyPlatformIconUrl && (
              <PlatformIconWrapper>
                <PlatformIcon src={applyPlatformIconUrl} />
              </PlatformIconWrapper>
            )}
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
