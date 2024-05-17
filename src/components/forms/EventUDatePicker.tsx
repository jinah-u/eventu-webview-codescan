import { SelectStyle } from './EventUSelect';
import { EventUSelectProps } from './fromType';
import { ReactComponent as CalendarIcon } from 'assets/icons/icon_calendar.svg';

const EventUDatePicker = ({ placeholder, ...props }: EventUSelectProps) => (
  <SelectStyle type="button" {...props}>
    {placeholder}
    <CalendarIcon />
  </SelectStyle>
);
export default EventUDatePicker;
