import { Skeleton as MuiSkeleton, styled } from '@mui/material';
import AspectRatioImage from 'components/image/AspectRatioImage';

export const Container = styled('div')(({}) => ({
  width: '100%',
  height: 'auto',
}));

export const Image = styled(AspectRatioImage)();

export const Pagination = styled('div')(({ theme }) => ({
  ...theme.typography.body3,
  color: theme.palette.white.main,
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  padding: '2px 8px',
  borderRadius: 100,
  position: 'absolute',
  bottom: 20,
  right: 20,
  zIndex: 2,
}));

export const Skeleton = styled(MuiSkeleton)(({}) => ({}));
