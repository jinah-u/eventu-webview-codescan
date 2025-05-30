import { Switch, SwitchProps, styled } from '@mui/material';

const EventUSwitch = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  borderRadius: 30,
  width: 50,
  height: 30,
  padding: 0,
  '& .MuiSwitch-root': {
    margin: 0,
  },
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 3,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(20px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: theme.palette.brand50.main,
      },
    },
    '& .MuiSwitch-thumb': {
      width: 24,
      height: 24,
      boxShadow: 'none',
    },
  },
  '& .MuiSwitch-track': {
    opacity: 1,
    backgroundColor: theme.palette.black20.main,
  },
}));

export default EventUSwitch;
