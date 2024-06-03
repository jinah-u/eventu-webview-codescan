import { Checkbox, FormControlLabel, FormControlLabelProps, styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';
import { ReactComponent as DisabledIcon } from 'assets/icons/checkbox_disabled_icon.svg';
import { ReactComponent as UncheckedIcon } from 'assets/icons/checkbox_outline_unchecked_icon.svg';
import { forwardRef } from 'react';
interface EventUFormControlLabelProps extends Omit<FormControlLabelProps, 'control'> {
  label: React.ReactNode;
}
export const CheckboxStyle = styled(Checkbox)({});
const FormControlLabelStyle = styled(FormControlLabel)({});

const EventUCheckbox = forwardRef<HTMLInputElement, EventUFormControlLabelProps>(
  ({ label, disabled, ...props }, ref) => (
    <FormControlLabelStyle
      control={<CheckboxStyle icon={disabled ? <DisabledIcon /> : <UncheckedIcon />} />}
      label={
        <EventUTypography typographyKey="body2" colorKey={disabled ? 'black40' : 'black90'}>
          {label}
        </EventUTypography>
      }
      disabled={disabled}
      {...props}
      ref={ref}
    />
  ),
);
export default EventUCheckbox;
