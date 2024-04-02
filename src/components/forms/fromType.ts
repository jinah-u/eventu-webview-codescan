import { ButtonProps } from '@mui/material';

export interface EventUComponentStyleProps {
  error?: boolean;
  correct?: boolean;
}
export interface EventUSelectStyleProps extends EventUComponentStyleProps {
  selected?: boolean;
}
export interface EventUSelectProps extends EventUSelectStyleProps, ButtonProps {
  placeholder: string;
}

export interface EventUInputProps extends EventUComponentStyleProps {}
export interface EventUFormType extends EventUComponentStyleProps {
  name: string;
}
export interface EventUFieldProps extends EventUComponentStyleProps {
  title?: string;
  descTop?: string;
  descLeft?: string;
  descRight?: string;
}
