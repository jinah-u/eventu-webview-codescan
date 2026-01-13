import { styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

export const Container = styled('div')``;

export const ContentContainer = styled('div')`
  padding: 20px;
  margin-bottom: 64px;
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

export const AnswerContent = styled('div')(({ theme }) => ({
  ...theme.typography.body1,
  color: theme.palette.black90.main,
  backgroundColor: theme.palette.black2.main,
  border: `1px solid ${theme.palette.black20.main}`,
  borderRadius: 12,
  padding: 16,

  overflowWrap: 'break-word',

  p: {
    padding: 0,
    margin: 0,
  },
}));

export const FooterContainer = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
}));

export const AnswerStatus = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.black30.main,
  padding: '16px 0px',
  textAlign: 'center',
}));

export const EventUScrollableText = styled('div')(({ theme }) => ({
  ...theme.typography.body1,
  color: theme.palette.black100.main,
  height: 56,
  width: '100%',
  border: `1px solid ${theme.palette.black20.main}`,
  outline: 'none',
  borderRadius: 12,
  padding: '16px',
  whiteSpace: 'nowrap',

  overflowX: 'auto',
  overflowY: 'hidden',

  '&::-webkit-scrollbar': {
    display: 'none',
  },
  /** :disabled */
  fontColor: theme.palette.black90.main,
  backgroundColor: theme.palette.black2.main,
  opacity: 1,
}));
