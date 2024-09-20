import { ImgSkeleton, SkeletonContainer, SkeletonItemBox, TextSkeleton } from './skeletons.style';
import { EventCardContent } from '../cards/EventCard';
import { Box, Card } from '@mui/material';

interface EventCardListSkeletonProps {
  listSize?: number;
  isSearch?: boolean;
}
const EventCardListSkeleton = ({ listSize = 10, isSearch = false }: EventCardListSkeletonProps) => {
  return (
    <SkeletonContainer style={{ padding: isSearch ? 0 : '0 20px' }}>
      {Array.from(new Array(listSize)).map((_, idx) => (
        <Card key={idx}>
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
