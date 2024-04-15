import styled from '@emotion/styled';
import { PropsWithChildren } from 'react';
import { EventUFieldProps } from './fromType';
import EventUTypography from 'components/typography/EventUTypography';
import { Typography, Collapse } from '@mui/material';
import { eventUColor } from 'constants/colors';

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
  descLeft = 'left default',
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
        <Typography
          variant="body2"
          color={eventUColor[error ? 'red50' : correct ? 'blue50' : 'black40']}>
          <Collapse in={error || correct}>{descLeft}</Collapse>
        </Typography>
        <EventUTypography typographyKey="body2" colorKey="black40">
          {descRight}
        </EventUTypography>
      </BottomDescBox>
    </EventUFieldBox>
  );
};
export default EventUField;
