import { styled } from '@mui/material';
import { ReactNode } from 'react';
import { EventUInputProps } from './fromType';
import EventUInput from './EventUInput';

interface InputWithBtnProps extends EventUInputProps {
  btnComponent: ReactNode;
  inputComponent?: ReactNode;
}

const InputContainer = styled('div')<EventUInputProps>(({ theme, error }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 6,
  borderRadius: 12,
  padding: '12px 16px',
  border: `1px solid ${error ? theme.palette.red.main : theme.palette.black20.main}`,
  ':focus-within': {
    border: `1px solid ${theme.palette.brand50.main}`,
  },
}));
const InputBaseWithBtn = styled(EventUInput)({
  width: '100%',
  padding: 0,
  border: 'none',
  ':focus': {
    border: 'none',
    outline: 'none',
  },
});

const InputWithBtn = ({ btnComponent, inputComponent, ...props }: InputWithBtnProps) => {
  return (
    <InputContainer>
      {inputComponent ? inputComponent : <InputBaseWithBtn {...props} />}
      {btnComponent}
    </InputContainer>
  );
};
export default InputWithBtn;
