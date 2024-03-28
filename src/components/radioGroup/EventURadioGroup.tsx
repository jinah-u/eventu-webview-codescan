import { RadioGroup, RadioGroupProps, styled } from '@mui/material';
import { PropsWithChildren } from 'react';

const RadioGroupStyle = styled(RadioGroup)(({ theme }) => ({}));
const EventURadioGroup = ({ children, ...props }: PropsWithChildren<RadioGroupProps>) => (
  <RadioGroupStyle {...props}>{children}</RadioGroupStyle>
);
export default EventURadioGroup;
