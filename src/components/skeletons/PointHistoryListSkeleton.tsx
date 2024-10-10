import { Box } from '@mui/material';
import { SkeletonContainer, SkeletonItemBox, TextSkeleton } from './skeletons.style';

const PointHistoryListItemSkeleton = () => {
  return (
    <SkeletonItemBox
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
      }}>
      <Box>
        <TextSkeleton width={120} />
        <TextSkeleton width={60} />
      </Box>
      <Box>
        <TextSkeleton width={80} />
      </Box>
    </SkeletonItemBox>
  );
};

const PointHistoryListSkeleton = () => {
  return (
    <SkeletonContainer style={{ gap: 0 }}>
      {Array.from(new Array(10)).map(() => (
        <PointHistoryListItemSkeleton />
      ))}
    </SkeletonContainer>
  );
};

export default PointHistoryListSkeleton;
