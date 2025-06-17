import { Box, Card, CardContent, CardProps, styled } from '@mui/material';
import { EventUChip, EventUTypography } from 'components';
import dayjs from 'dayjs';
import { dateTimeUtils, parserUtils } from 'utils';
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
  position: 'relative',
  display: 'grid',
  gap: '12px',
});
const EventCardImg = styled(AspectRatioImage)`
  border-radius: 12px 12px 0 0;
`;
const ContentBox = styled(Box)({
  display: 'grid',
  gap: '8px',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  paddingBottom: '20px',
});
const DescBox = styled(Box)({
  display: 'grid',
  gap: 4,
  padding: '0 20px',
});
const Title = styled('div')(({ theme }) => ({
  ...theme.typography.body1M,
  textOverflow: 'ellipsis',
  overflow: 'hidden',
}));
const SubTitleBox = styled(Box)({
  position: 'absolute',
  top: '8px',
  left: '8px',
  background: 'rgba(0, 0, 0, 0.6)',
  padding: '4px 8px',
  borderRadius: '10px',
  display: 'flex',
  flexFlow: 'row nowrap',
  alignItems: 'center',
  justifyContent: 'center',
});

const PlatformIconWrapper = styled('div')`
  background-color: ${({ theme }) => theme.palette.black2.main};
  border-radius: 100px;
`;
const PlatformIcon = styled('img')`
  display: block;
  width: 20px;
  height: 20px;
  margin: 6px;
`;
const EventChipsList = styled(Box)({
  display: 'flex',
  gap: '8px',
  overflowX: 'scroll',
  scrollbarWidth: 'none',
  webkitScrollbar: 'none',
  padding: '0 20px',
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
          ratio={{ x: 320, y: 320 }}
          objectFit="cover"
          objectPosition="top"
          src={cardImg}
          onError={() => setCardImg(fallbackCardImg)}
        />
        <ContentBox>
          <DescBox>
            <Title>{eventNm}</Title>
            <SubTitleBox>
              <EventUTypography typographyKey="descriptionB" colorKey="white">
                {dateTimeUtils.eventEndDateCalculation(eventEndDt)}&nbsp;
              </EventUTypography>
              <EventUTypography typographyKey="descriptionB" colorKey="white">
                ({parserUtils.toLimitedString(participants, 999, '+')}명 참여중)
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
              <EventUChip
                key={idx}
                label={parserUtils.toLimitedLengthString(prize, 8)}
                chiptype="filled"
                disablePressEffect
              />
            ))}
            {!!applyTypeLabel && (
              <EventUChip
                label={parserUtils.toLimitedLengthString(applyTypeLabel, 8)}
                chiptype="filled"
                disablePressEffect
              />
            )}
          </EventChipsList>
        </ContentBox>
      </EventCardContent>
    </Card>
  );
};
export default EventCard;
