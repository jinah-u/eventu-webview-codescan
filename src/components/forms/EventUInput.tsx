import { forwardRef } from 'react';
import { EventUInputProps } from './fromType';
import { styled } from '@mui/material';

const S = {
  Input: styled('input')<EventUInputProps>(({ theme, error }) => ({
    ...theme.typography.body1,
    color: theme.palette.black100.main,
    height: 56,
    border: `1px solid ${theme.palette.black20.main}`,
    ...(error && { border: `1px solid ${theme.palette.red.main}` }),
    outline: 'none',
    borderRadius: 12,
    padding: 16,
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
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
    },
  })),
};

const EventUInput = forwardRef<HTMLInputElement, EventUInputProps>(
  ({ onChange, ...props }, ref) => {
    return (
      <S.Input
        {...props}
        onChange={ev => {
          // AOS 키보드에서 인풋이 maxLength를 넘어가는 현상 해결
          if (typeof props.maxLength === 'number' && ev.target.value) {
            ev.target.value = ev.target.value.slice(0, props.maxLength);
          }
          onChange(ev);
        }}
        ref={ref}
      />
    );
  },
);

export default EventUInput;
