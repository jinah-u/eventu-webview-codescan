import { EventUInputProps } from './fromType';
import { styled } from '@mui/material';
const EventUInput = styled('input')<EventUInputProps>(({ theme, error = false }) => ({
  ...theme.typography.body1,
  color: theme.palette.black100.main,
  height: '56px',
  border: `1px solid ${theme.palette.black20.main}`,
  outline: 'none',
  borderRadius: '12px',
  ...(error && { border: `1px solid ${theme.palette.red.main}` }), // error가 true일 때만 적용
  padding: '16px',
  '::placeholder': {
    color: theme.palette.black40.main,
  },
  ':focus': {
    border: `1px solid ${theme.palette.brand50.main}`,
  },
  ':disabled': {
    color: theme.palette.black90.main,
    backgroundColor: theme.palette.black2.main,
    opacity: 1,
    '-webkit-opacity': 1,
    '-webkit-text-fill-color': '#000',
  },
}));
export default EventUInput;
