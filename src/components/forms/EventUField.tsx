import styled from '@emotion/styled';
import { PropsWithChildren } from 'react';
import { EventUFieldProps } from './fromType';
import EventUTypography from 'components/typography/BasicTypograpy';

const EventUFieldBox = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  width: '100%',
});
const BottomDescBox = styled.div({
  display: 'flex',
  gap: '8px',
  width: '100%',
  justifyContent: 'space-between',
});
const EventUField = ({
  children,
  title,
  descTop,
  descLeft,
  descRight,
}: PropsWithChildren<EventUFieldProps>) => {
  return (
    <EventUFieldBox>
      <EventUTypography typographyKey="body1B">{title}</EventUTypography>
      <EventUTypography typographyKey="body2">{descTop}</EventUTypography>
      {children}
      <BottomDescBox>
        <EventUTypography typographyKey="body2">{descLeft}</EventUTypography>
        <EventUTypography typographyKey="body2">{descRight}</EventUTypography>
      </BottomDescBox>
    </EventUFieldBox>
  );
};
export default EventUField;
