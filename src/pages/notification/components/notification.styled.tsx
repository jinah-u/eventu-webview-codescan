import { styled } from '@mui/material';

export const NotificationListContainer = styled('div')({
  padding: '15px 0 0',
});
export const ListTabBox = styled('div')({
  height: 50,
  display: 'flex',
  gap: 10,
  position: 'sticky',
  top: 0,
  padding: '0 20px',
  alignItems: 'center',
});
export const TabBtn = styled('button')<{ active?: boolean }>(({ theme, active = false }) => ({
  ...(active ? theme.typography.body2M : theme.typography.body2),
  background: theme.palette.white.main,
  border: 'none',
  color: active ? theme.palette.black90.main : theme.palette.black40.main,
  height: 50,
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
  marginTop: 200,
});
