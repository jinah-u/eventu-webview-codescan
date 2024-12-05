import { styled } from '@mui/material';
import { dateTimeUtils } from 'utils';
import { EventUComponentStyleProps, EventUHtmlDatePickerProps } from './fromType';
import { forwardRef } from 'react';

const S = {
  Input: styled('input')<EventUComponentStyleProps>`
    font-size: 14px;
    font-weight: 400;
    font-family: 'Noto Sans KR';
    width: 100%;
    height: 56px;
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: center;
    background-color: ${({ theme }) => theme.palette.white.main};
    border: 1px solid
      ${({ theme, error }) => (error ? theme.palette.error.main : theme.palette.black20.main)};
    border-radius: 12px;
    outline: none;
  `,
};

const EventUHtmlDatePicker = forwardRef<HTMLInputElement, EventUHtmlDatePickerProps>(
  ({ value, ...props }, ref) => (
    <S.Input
      type="date"
      value={value ? dateTimeUtils.dashedYYYYMMDD(String(value)) : ''}
      {...props}
      ref={ref}
    />
  ),
);

export default EventUHtmlDatePicker;
