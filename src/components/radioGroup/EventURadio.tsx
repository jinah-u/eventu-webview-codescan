import { FormControlLabel, FormControlLabelProps, Radio, styled } from '@mui/material';
import { ReactComponent as DisabledIcon } from 'assets/icons/radio_disabled_icon.svg';
import { ReactComponent as EnableIcon } from 'assets/icons/radio_unchecked_icon.svg';
import EventUTypography from 'components/typography/EventUTypography';

const RadioStyle = styled(Radio)(({}) => ({}));
const EventURadio = ({ label, disabled, ...props }: Omit<FormControlLabelProps, 'control'>) => (
  <FormControlLabel
    control={<RadioStyle disabled={disabled} icon={disabled ? <DisabledIcon /> : <EnableIcon />} />}
    label={
      <EventUTypography typographyKey="body2" colorKey={disabled ? 'black40' : 'black90'}>
        {label}
      </EventUTypography>
    }
    {...props}></FormControlLabel>
);

export default EventURadio;
