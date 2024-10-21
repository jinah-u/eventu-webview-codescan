import { styled } from '@mui/material';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

export const Container = styled('div')``;

export const ContentContainer = styled('div')`
  padding: 20px;
  margin-bottom: 64px;
`;
export const FooterContainer = styled(FixedBottomContainer)(({ theme }) => ({}));

export const AnswerStatus = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  color: theme.palette.black30.main,
  padding: '16px 0px',
  textAlign: 'center',
}));
