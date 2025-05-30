import { ForwardedRef, forwardRef, ReactNode } from 'react';
import { EventUInputProps } from './fromType';
import { styled, Box } from '@mui/material';

export interface ExtendedEventUInputProps extends EventUInputProps {
  endIcon?: ReactNode;
  endButton?: ReactNode;
  onEndButtonClick?: () => void;
}

const S = {
  InputContainer: styled(Box)`
    position: relative;
    width: 100%;
  `,
  Input: styled('input')<ExtendedEventUInputProps>(({ theme, error, endIcon }) => ({
    ...theme.typography.body1,
    color: theme.palette.black100.main,
    height: 56,
    width: '100%',
    border: `1px solid ${theme.palette.black20.main}`,
    ...(error && { border: `1px solid ${theme.palette.red.main}` }),
    outline: 'none',
    borderRadius: 12,
    padding: '16px',
    ...(endIcon && { paddingRight: '48px' }),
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
  EndIconWrapper: styled(Box)`
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  `,
};

const EventUInput = forwardRef<HTMLInputElement, ExtendedEventUInputProps>(
  (props, ref: ForwardedRef<HTMLInputElement>) => {
    const { endIcon, onChange, endButton, onEndButtonClick, ...restProps } = props;

    return (
      <S.InputContainer>
        <S.Input
          {...restProps}
          onChange={ev => {
            // AOS 키보드에서 인풋이 maxLength를 넘어가는 현상 해결
            if (typeof props.maxLength === 'number' && ev.target.value) {
              ev.target.value = ev.target.value.slice(0, props.maxLength);
            }
            props.onChange?.(ev);
          }}
          ref={ref}
          endIcon={endIcon}
          error={props.error}
        />
        {endIcon && !props.value && <S.EndIconWrapper>{endIcon}</S.EndIconWrapper>}
        {endButton && <S.EndIconWrapper onClick={onEndButtonClick}>{endButton}</S.EndIconWrapper>}
      </S.InputContainer>
    );
  },
);

export default EventUInput;
