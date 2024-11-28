import { PropsWithChildren } from 'react';
import { EventUFieldProps } from './fromType';
import EventUTypography from 'components/typography/EventUTypography';
import { Collapse, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { ReactComponent as CheckIcon } from 'assets/icons/ico_check.svg';

interface StyleProps {
  light?: boolean;
}
export const EventUFieldBox = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
});
export const TitleBox = styled('div')<StyleProps>(({ theme, light }) => ({
  ...(light ? theme.typography.body2M : theme.typography.body1B),
  color: light ? theme.palette.black80.main : theme.palette.black90.main,
  display: 'flex',
  gap: 4,
  alignItems: 'center',
  marginBottom: light ? 12 : 8,
}));
export const DescBox = styled('div')<StyleProps>(({ theme, light }) => ({
  ...theme.typography.body2,
  color: theme.palette.black40.main,
  marginBottom: light ? 12 : 8,
}));
export const BottomDescBox = styled('div')<StyleProps>(({ light }) => ({
  position: 'relative',
  width: '100%',
  padding: '0 16px',
  marginTop: 8,
  display: 'flex',
  flexFlow: 'row nowrap',
}));
export const BottomDescLeftBox = styled('div')<StyleProps>(({ light }) => ({
  display: 'none',
}));
export const BottomDescRightBox = styled('div')<StyleProps>(({ light }) => ({
  position: 'relative',
  top: 0,
  right: 0,
}));

const EventUField = ({
  children,
  title,
  light,
  descTop,
  descLeft,
  descRight,
  checked,
  error = false,
  correct = false,
  defaultText = false,
}: PropsWithChildren<EventUFieldProps>) => {
  const isShowBottomDesc = error || correct || defaultText;

  return (
    <EventUFieldBox>
      {title && (
        <TitleBox light={light}>
          {title}
          {checked !== undefined && (
            <CheckIcon
              width={20}
              height={20}
              display="block"
              color={checked ? eventUColor.brand50 : eventUColor.black40}
            />
          )}
        </TitleBox>
      )}
      {descTop && <DescBox light={light}>{descTop}</DescBox>}
      {children}
      <BottomDescBox style={{ justifyContent: isShowBottomDesc ? 'space-between' : 'flex-end' }}>
        <BottomDescLeftBox light={light} style={{ display: isShowBottomDesc ? 'block' : 'none' }}>
          <EventUTypography
            typographyKey="body2"
            colorKey={error ? 'red50' : correct ? 'blue50' : 'black40'}>
            <Collapse in={isShowBottomDesc}>{descLeft}</Collapse>
          </EventUTypography>
        </BottomDescLeftBox>
        <BottomDescRightBox>
          <EventUTypography typographyKey="body2" colorKey="black40">
            {descRight}
          </EventUTypography>
        </BottomDescRightBox>
      </BottomDescBox>
    </EventUFieldBox>
  );
};
export default EventUField;
