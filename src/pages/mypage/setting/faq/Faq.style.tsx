import { styled } from '@mui/material';
import { EventUBtn } from 'components';
import { ReactComponent as Pen } from 'assets/icons/ico_pen.svg';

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
  padding-bottom: 1px;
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

export const PenIcon = styled(Pen)(() => ({
  width: 20,
  height: 20,
  display: 'block',
}));
