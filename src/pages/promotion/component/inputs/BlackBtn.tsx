import { ButtonBase, styled } from '@mui/material';

const BlackBtn = styled(ButtonBase)(({ theme }) => ({
  ...theme.typography.body1B,
  backgroundColor: theme.palette.black100.main,
  borderRadius: 16,
  minWidth: 80,
  padding: '16px 0px',
  color: theme.palette.white.main,
  fontFamily: 'Gmarket Sans TTF',
  '&:disabled': {
    backgroundColor: theme.palette.black40.main,
    color: theme.palette.black10.main,
  },
  '&:active': {
    backgroundColor: theme.palette.black70.main,
  },
}));

export default BlackBtn;
