import { Box, Container, Skeleton, styled } from '@mui/material';

export const SkeletonContainer = styled(Container)(() => ({
  display: 'grid',
  gap: 12,
}));

export const SkeletonItemBox = styled(Box)(() => ({}));

export const ImgSkeleton = styled(Skeleton)(() => ({
  borderRadius: 20,
}));

export const EventCardSkeletonItemBox = styled(Box)(() => ({
  padding: '0 20px 20px',
}));

export const EventCardImgSkeleton = styled(Skeleton)(() => ({
  borderRadius: '20px 20px 0 0',
}));

export const TextSkeleton = styled(Skeleton)(() => ({}));
