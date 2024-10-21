import dayjs from 'dayjs';
import { SelectStyle } from './EventUSelect';
import { EventUSelectProps } from './fromType';
import { ReactComponent as CalendarIcon } from 'assets/icons/icon_calendar.svg';
import { forwardRef } from 'react';
import { dateTimeUtils } from 'utils';
import { styled } from '@mui/material';

const DatePickerStyle = styled(SelectStyle)(({ theme }) => ({
  justifyContent: 'end',
}));

const PlaceholderStyle = styled('div')(({ theme }) => ({
  ...theme.typography.body2M,
  width: '100%',
}));

const EventUDatePicker = forwardRef<HTMLButtonElement, EventUSelectProps>(
  ({ placeholder, ...props }, ref) => {
    placeholder = dateTimeUtils.YYYYMMDD(
      (() => {
        if (dayjs(placeholder).isValid()) return dayjs(placeholder);
        if (dayjs(placeholder, 'YYYY.MM.DD').isValid()) return dayjs(placeholder, 'YYYY.MM.DD');
        return dayjs().set('month', 0).set('date', 1);
      })(),
    );

    return (
      <DatePickerStyle type="button" ref={ref} {...props}>
        <PlaceholderStyle>{placeholder}</PlaceholderStyle>
        <CalendarIcon />
      </DatePickerStyle>
    );
  },
);

export default EventUDatePicker;
