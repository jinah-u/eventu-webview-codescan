import { ReactComponent as Arrow } from 'assets/icons/select_ico_under_arrow.svg';
import { EventUSelectProps, EventUSelectStyleProps } from './fromType';
import styled from '@emotion/styled';
import { eventUColor } from '../../constants/colors';
export const SelectStyle = styled.button<EventUSelectStyleProps>(({ error, selected }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  fontSize: '16px',
  fontWeight: 400,
  fontFamily: 'Noto Sans KR',
  width: '100%',
  color: selected ? eventUColor.black100 : eventUColor.black40,
  backgroundColor: eventUColor.white,
  border: `1px solid ${error ? eventUColor.red50 : eventUColor.black20}`,
  borderRadius: '12px',
  outline: 'none',
  padding: '14px 16px',
  '::placeholder': {
    color: eventUColor.black40,
  },
  ':focus': {
    border: `1px solid ${eventUColor.brand50}`,
  },
  ':disabled': {
    color: eventUColor.black10,
    backgroundColor: eventUColor.black2,
  },
}));

const EventUSelect = ({ placeholder, ...props }: EventUSelectProps) => (
  <SelectStyle {...props} type="button">
    {placeholder}
    <Arrow />
  </SelectStyle>
);
export default EventUSelect;
