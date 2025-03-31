import { ButtonBase, styled } from '@mui/material';

const GradientBtn = styled(ButtonBase)(({ theme }) => ({
  ...theme.typography.body1M,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.white.main,
  backgroundColor: theme.palette.black90.main,
  padding: '14px 0',
  gap: 10,
  borderRadius: 16,
  ':disabled': {
    backgroundColor: theme.palette.black40.main,
  },
}));
export default GradientBtn;
