import { ReactComponent as Arrow } from 'assets/icons/select_ico_under_arrow.svg';
import { SelectStyle } from './FormStyles';
import { EventUSelectProps } from './fromType';

const EventUSelect = ({ placeholder, ...props }: EventUSelectProps) => (
  <SelectStyle {...props}>
    {placeholder}
    <Arrow />
  </SelectStyle>
);
export default EventUSelect;
