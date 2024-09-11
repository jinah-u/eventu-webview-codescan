import { Box, Container, Skeleton, styled } from '@mui/material';

export const SkeletonContainer = styled(Container)(() => ({
  display: 'grid',
  gap: 12,
}));

export const SkeletonItemBox = styled(Box)(() => ({}));

export const ImgSkeleton = styled(Skeleton)(() => ({
  borderRadius: 20,
}));

export const TextSkeleton = styled(Skeleton)(() => ({}));
