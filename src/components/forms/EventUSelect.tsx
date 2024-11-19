import { ReactComponent as Arrow } from 'assets/icons/select_ico_under_arrow.svg';
import { EventUSelectProps, EventUSelectStyleProps } from './fromType';
import styled from '@emotion/styled';
import { eventUColor } from '../../constants/colors';
import { forwardRef } from 'react';
import { debounce } from '@mui/material';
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

const EventUSelect = forwardRef<HTMLButtonElement, EventUSelectProps>(
  ({ placeholder, onClick, ...props }, ref) => {
    const handleClick = debounce(onClick, 500);
    return (
      <SelectStyle {...props} onClick={handleClick} type="button" ref={ref}>
        {placeholder || '선택'}
        <Arrow />
      </SelectStyle>
    );
  },
);

export default EventUSelect;
