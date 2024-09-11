import { ImgSkeleton, SkeletonContainer, SkeletonItemBox, TextSkeleton } from './skeletons.style';
import { EventCardContent } from '../cards/EventCard';
import { Box, Card } from '@mui/material';

interface EventCardListSkeletonProps {
  listSize?: number;
}
const EventCardListSkeleton = ({ listSize = 10 }: EventCardListSkeletonProps) => {
  return (
    <SkeletonContainer style={{ padding: '0 20px' }}>
      {Array.from(new Array(listSize)).map(() => (
        <Card>
          <EventCardContent>
            <ImgSkeleton variant={'rectangular'} style={{ width: '100%', height: 156 }} />
            <SkeletonItemBox style={{ display: 'grid', gap: 10 }}>
              <TextSkeleton variant={'rounded'} />
              <TextSkeleton variant={'rounded'} />
              <Box style={{ display: 'flex', gap: 10 }}>
                <TextSkeleton variant={'rounded'} width={50} />
                <TextSkeleton variant={'rounded'} width={50} />
              </Box>
            </SkeletonItemBox>
          </EventCardContent>
        </Card>
      ))}
    </SkeletonContainer>
  );
};
export default EventCardListSkeleton;
