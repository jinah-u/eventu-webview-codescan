import { Checkbox, FormControlLabel, FormControlLabelProps, styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import { ReactComponent as DisabledIcon } from 'assets/icons/checkbox_disabled_icon.svg';
import { ReactComponent as UncheckedIcon } from 'assets/icons/checkbox_outline_unchecked_icon.svg';
interface EventUFormControlLabelProps extends Omit<FormControlLabelProps, 'control'> {
  label: React.ReactNode;
}
export const CheckboxStyle = styled(Checkbox)({});
const FormControlLabelStyle = styled(FormControlLabel)({});
const EventUCheckbox = ({ label, disabled, ...props }: EventUFormControlLabelProps) => (
  <FormControlLabelStyle
    control={<CheckboxStyle icon={disabled ? <DisabledIcon /> : <UncheckedIcon />} />}
    label={
      <EventUTypography typographyKey="body2" colorKey={disabled ? 'black40' : 'black90'}>
        {label}
      </EventUTypography>
    }
    disabled={disabled}
    {...props}
  />
);
export default EventUCheckbox;
