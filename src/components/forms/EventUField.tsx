import styled from '@emotion/styled';
import { PropsWithChildren } from 'react';
import { EventUFieldProps } from './fromType';
import EventUTypography from 'components/typography/EventUTypography';
import { Typography, Collapse } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { ReactComponent as CheckIcon } from 'assets/icons/ico_check.svg';

export const EventUFieldBox = styled.div({
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
  width: '100%',
});
export const TitleBox = styled.div({
  display: 'flex',
  gap: 4,
  alignItems: 'center',
});
export const BottomDescBox = styled.div({
  display: 'flex',
  gap: 8,
  width: '100%',
  justifyContent: 'space-between',
  padding: `0 16px`,
});
// BottomDescBox Gap 보정
const LiftBox = styled.div();

const EventUField = ({
  children,
  title,
  light,
  descTop,
  descLeft,
  descRight,
  required,
  checked,
  error = false,
  correct = false,
}: PropsWithChildren<EventUFieldProps>) => {
  return (
    <EventUFieldBox>
      {title && (
        <TitleBox>
          <EventUTypography
            typographyKey={light ? 'body2M' : 'body1B'}
            colorKey={light ? 'black80' : 'black90'}>
            {title}
          </EventUTypography>
          <EventUTypography typographyKey="body1B" colorKey="black90">
            {required && (
              <EventUTypography typographyKey="body1B" colorKey="brand50">
                {' *'}
              </EventUTypography>
            )}
          </EventUTypography>
          {checked !== undefined && (
            <CheckIcon
              width={20}
              height={20}
              color={checked ? eventUColor.brand50 : eventUColor.black40}
            />
          )}
        </TitleBox>
      )}
      {descTop && (
        <EventUTypography typographyKey="body2" colorKey="black40">
          {descTop}
        </EventUTypography>
      )}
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
      {(error || correct) && <LiftBox />}
    </EventUFieldBox>
  );
};
export default EventUField;
