import dayjs from 'dayjs';
import { SelectStyle } from './EventUSelect';
import { EventUSelectProps } from './fromType';
import { ReactComponent as CalendarIcon } from 'assets/icons/icon_calendar.svg';
import { forwardRef } from 'react';
import { dateTimeUtils } from 'utils';

const EventUDatePicker = forwardRef<HTMLButtonElement, EventUSelectProps>(
  ({ placeholder, ...props }, ref) => {
    placeholder =
      !!placeholder && dayjs(placeholder).isValid()
        ? dateTimeUtils.YYYYMMDD(dayjs(placeholder))
        : dateTimeUtils.YYYYMMDD(dayjs().set('month', 0).set('date', 1));

    return (
      <SelectStyle type="button" ref={ref} {...props}>
        {placeholder}
        <CalendarIcon />
      </SelectStyle>
    );
  },
);

export default EventUDatePicker;
