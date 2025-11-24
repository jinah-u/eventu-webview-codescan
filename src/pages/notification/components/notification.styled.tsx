import { styled } from '@mui/material';

export const NotificationListContainer = styled('div')(({ theme }) => ({
  background: theme.palette.black2.main,
  minHeight: '100vh',
}));
export const ListTabBox = styled('div')(({ theme }) => ({
  background: theme.palette.white.main,
  height: 50,
  display: 'flex',
  flexWrap: 'nowrap',
  gap: 10,
  position: 'sticky',
  top: 0,
  zIndex: 10,
  padding: '12px 7px 12px 20px',
  alignItems: 'center',
  overflowX: 'auto',
  overflowY: 'hidden',
  scrollbarWidth: 'none',
  msOverflowStyle: 'none',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
  transition: 'padding 0.2s ease',
}));
export const TabBtn = styled('button')<{ active?: boolean }>(({ theme, active = false }) => ({
  ...(active ? theme.typography.body2M : theme.typography.body2),
  background: 'none',
  border: 'none',
  color: active ? theme.palette.black90.main : theme.palette.black40.main,
  height: 50,
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  gap: 4,
  '& img': {
    width: 16,
    height: 16,
  },
}));
export const ContentContainer = styled('div')({ height: '100%' });
export const EmptyContents = styled('div')({
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 10,
  marginTop: 89,
});
