import { Box, Card, CardContent, CardProps, styled } from '@mui/material';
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

export const EventCardContent = styled(CardContent)({
  display: 'grid',
  gap: '12px',
});
const EventCardImg = styled(AspectRatioImage)`
  border-radius: 12px;
`;
const ContentBox = styled(Box)({
  display: 'grid',
  gap: '8px',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
});
const DescBox = styled(Box)({
  display: 'grid',
  gap: 4,
});
const Title = styled('div')(({ theme }) => ({
  ...theme.typography.body1M,
  textOverflow: 'ellipsis',
  overflow: 'hidden',
}));
const SubTitleBox = styled(Box)({
  display: 'flex',
  justifyContent: 'left',
  gap: '8px',
});
const PlatformIconWrapper = styled('div')`
  width: 32px;
  min-width: 32px;
  height: 32px;
  min-height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${({ theme }) => theme.palette.black2.main};
  border-radius: 100px;
`;
const PlatformIcon = styled('img')`
  width: 20px;
  height: 20px;
`;
const EventChipsList = styled(Box)({
  display: 'flex',
  gap: '8px',
  overflowX: 'scroll',
  scrollbarWidth: 'none',
  webkitScrollbar: 'none',
});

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
  const MAX_CARD_PRIZE_COUNT = 2;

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
        <ContentBox>
          <DescBox>
            <Title>{eventNm}</Title>
            <SubTitleBox>
              <EventUTypography typographyKey="body3M" colorKey="brand50">
                {dateTimeUtils.eventEndDateCalculation(eventEndDt)}
              </EventUTypography>
              <EventUTypography typographyKey="body3" colorKey="black40">
                {participants}명 참여중
              </EventUTypography>
            </SubTitleBox>
          </DescBox>
          <EventChipsList>
            {!!applyPlatformIconUrl && (
              <PlatformIconWrapper>
                <PlatformIcon src={applyPlatformIconUrl} />
              </PlatformIconWrapper>
            )}
            {prizeList.slice(0, MAX_CARD_PRIZE_COUNT).map((prize, idx) => (
              <EventUChip key={idx} label={prize} chiptype="filled" />
            ))}
            {!!applyTypeLabel && <EventUChip label={applyTypeLabel} chiptype="filled" />}
          </EventChipsList>
        </ContentBox>
      </EventCardContent>
    </Card>
  );
};
export default EventCard;
