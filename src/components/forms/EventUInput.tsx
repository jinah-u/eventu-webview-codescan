import styled from '@emotion/styled';
import { eventUColor } from 'constants/colors';
import { EventUInputProps } from './fromType';
const EventUInput = styled.input<EventUInputProps>(({ error = false }) => ({
  width: '100%',
  fontSize: '16px',
  fontWeight: 400,
  fontFamily: 'Noto Sans KR',
  color: eventUColor.black100,
  border: `1px solid ${eventUColor.black20}`,
  borderRadius: '12px',
  ...(error && { outline: `1px solid ${eventUColor.red50}` }), // error가 true일 때만 적용
  padding: '16px',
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
export default EventUInput;
