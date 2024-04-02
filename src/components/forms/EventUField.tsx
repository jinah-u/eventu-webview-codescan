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
  padding: '0 16px',
});
const EventUField = ({
  children,
  title,
  descTop,
  descLeft,
  descRight,
  error = false,
  correct = false,
}: PropsWithChildren<EventUFieldProps>) => {
  return (
    <EventUFieldBox>
      <EventUTypography typographyKey="body1B" colorKey="black90">
        {title}
      </EventUTypography>
      <EventUTypography typographyKey="body2" colorKey="black40">
        {descTop}
      </EventUTypography>
      {children}
      <BottomDescBox>
        <EventUTypography
          typographyKey="body2"
          colorKey={error ? 'red50' : correct ? 'blue50' : 'black40'}>
          {descLeft}
        </EventUTypography>
        <EventUTypography typographyKey="body2" colorKey="black40">
          {descRight}
        </EventUTypography>
      </BottomDescBox>
    </EventUFieldBox>
  );
};
export default EventUField;
