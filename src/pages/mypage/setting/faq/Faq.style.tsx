import { styled } from '@mui/material';
import { EventUBtn } from 'components';
// import { ReactComponent as Pen } from 'assets/icons/ico_pen.svg';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

export const Title = styled('div')`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-right: 16px;
`;

export const TitleText = styled('span')(({ theme }) => ({
  ...theme.typography.body1M,
  color: theme.palette.black90.main,
  maxHeight: 48,
  // for ellipsis
  display: '-webkit-box',
  wordBreak: 'break-word',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
}));

export const Container = styled('div')`
  background-color: ${({ theme }) => theme.palette.black2.main};
  min-height: 100dvh;
`;

export const Content = styled('div')``;

export const QnaButton = styled(EventUBtn)(({ theme }) => ({
  ...theme.typography.body1B,
  backgroundColor: theme.palette.white.main,
  position: 'absolute',
  bottom: 20,
  right: 16,
  borderRadius: 40,
  padding: '12px 16px 12px 20px',
  gap: 4,
  border: '1.5px solid #7901E1',
  ':hover': {
    backgroundColor: theme.palette.white.main,
  },
}));

// export const PenIcon = styled(Pen)(() => ({
//   width: 20,
//   height: 20,
//   display: 'block',
// }));

export const QnaButtonContainer = styled(FixedBottomContainer)(({ theme }) => ({
  border: 0,
  textAlign: 'center',
  backgroundColor: theme.palette.white.main,
  borderTop: `1px solid ${theme.palette.black6.main}`,
  gap: 4,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
}));

export const EmptyQnaButtonContainer = styled('div')(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  left: '50%',
  transform: 'translateX(-50%)',
  width: '100%',
  maxWidth: 430,
  padding: '8px 16px 16px 20px',
  backgroundColor: theme.palette.white.main,
  borderTop: `1px solid ${theme.palette.black6.main}`,
  gap: 4,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  zIndex: 10,
}));

export const EmptyContainer = styled('div')`
  background-color: ${({ theme }) => theme.palette.black2.main};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100dvh;
`;

export const EmptyImage = styled('img')`
  width: 70px;
  height: 70px;
  margin-bottom: 12px;
`;

export const FaqContainer = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  marginBottom: 75,
  minHeight: 'calc(100dvh - 75px)',
}));
