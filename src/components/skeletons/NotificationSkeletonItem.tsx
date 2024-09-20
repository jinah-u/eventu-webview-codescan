import { ImgSkeleton, SkeletonItemBox, TextSkeleton } from './skeletons.style';
import { Box } from '@mui/material';

const NotificationSkeletonItem = () => {
  return (
    <SkeletonItemBox
      style={{
        display: 'grid',
        gridTemplateColumns: '100px auto',
        padding: '12px 0',
      }}>
      <ImgSkeleton variant={'rounded'} width={72} height={72} />
      <Box>
        <TextSkeleton width={'30%'} />
        <TextSkeleton width={'70%'} />
        <TextSkeleton />
      </Box>
    </SkeletonItemBox>
  );
};
export default NotificationSkeletonItem;
