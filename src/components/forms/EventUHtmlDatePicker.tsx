import { styled } from '@mui/material';
import { ComponentProps } from 'react';
import { dateTimeUtils } from 'utils';

interface EventUHtmlDatePickerProps extends ComponentProps<'input'> {
  value?: string;
  error?: boolean;
}

const S = {
  EventUHtmlDatePicker: styled(({ error, ...props }: EventUHtmlDatePickerProps) => (
    <input {...props} type="date" />
  ))`
    font-size: 16px;
    font-weight: 400;
    font-family: 'Noto Sans KR';
    width: 100%;
    background-color: ${({ theme }) => theme.palette.white.main};
    border: 1px solid
      ${({ theme, error }) => (error ? theme.palette.error.main : theme.palette.black20.main)};
    border-radius: 12px;
    outline: none;
    padding: 14px 16px;
  `,
};

const EventUHtmlDatePicker = ({ value, ...props }: EventUHtmlDatePickerProps) => {
  return (
    <S.EventUHtmlDatePicker value={value ? dateTimeUtils.dashedYYYYMMDD(value) : ''} {...props} />
  );
};

export default EventUHtmlDatePicker;
