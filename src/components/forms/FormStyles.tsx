import styled from '@emotion/styled';
import { eventUColor } from 'constants/colors';
import { EventUSelectStyleProps } from './fromType';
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
  padding: '14px 16px',
  '::placeholder': {
    color: eventUColor.black40,
  },
  ':focus': {
    outline: `1px solid ${eventUColor.brand50}`,
  },
  ':disabled': {
    color: eventUColor.black10,
    backgroundColor: eventUColor.black2,
  },
}));
