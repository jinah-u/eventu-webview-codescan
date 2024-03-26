import styled from '@emotion/styled';
import { eventUColor } from 'constants/colors';
import { ReactNode } from 'react';

interface EventUTextFieldProps {
  title: string;
  descTop: ReactNode;
  descLeft: ReactNode;
  descRight: ReactNode;
}

const EventUTextFieldBox = styled.div({});
const EventUInput = styled.input({
  fontSize: '16px',
  fontWeight: 400,
  fontFamily: 'Noto Sans KR',
  width: '100%',
  color: eventUColor.black90,
  border: `1px solid ${eventUColor.black20}`,
  borderRadius: '12px',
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
});
const EventUTextField = ({}: EventUTextFieldProps) => (
  <EventUTextFieldBox>
    <EventUInput placeholder="enable" disabled></EventUInput>
  </EventUTextFieldBox>
);
export default EventUTextField;
