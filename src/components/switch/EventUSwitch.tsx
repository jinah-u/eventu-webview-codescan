import { FormControlLabel, Switch, SwitchProps, styled } from '@mui/material';

const SwitchStyle = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  borderRadius: 26,
  width: 42,
  height: 26,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 3,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: theme.palette.brand50.main,
        opacity: 1,
        border: 0,
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.5,
      },
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: '#33cf4d',
      border: '6px solid #fff',
    },
    '&.Mui-disabled .MuiSwitch-thumb': {
      color: theme.palette.mode === 'light' ? '#e6e6e6' : '#4d4d4d',
    },
    '&.Mui-disabled + .MuiSwitch-track': {
      opacity: theme.palette.mode === 'light' ? 0.7 : 0.3,
    },
    '&.MuiSwitch-thumb': {
      width: 34,
      height: 34,
      boxShadow: 'none',
    },
    '&.MuiSwitch-track': {
      borderRadius: 26,
      backgroundColor: theme.palette.black40.main,
      opacity: 1,
      transition: theme.transitions.create(['background-color'], {
        duration: 500,
      }),
    },
  },
}));
const EventUSwitch = () => (
  <FormControlLabel control={<SwitchStyle sx={{ m: 1 }} />} label="EventUSwitch" />
);
export default EventUSwitch;
