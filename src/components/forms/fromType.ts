import { ButtonProps } from '@mui/material';
import { TextareaAutosizeProps } from 'react-textarea-autosize';

export interface EventUComponentStyleProps {
  error?: boolean;
  correct?: boolean;
}
export interface EventUSelectStyleProps extends EventUComponentStyleProps {
  selected?: boolean;
}
export interface EventUSelectProps extends EventUSelectStyleProps, ButtonProps {
  placeholder?: string;
}

export interface EventUInputProps extends EventUComponentStyleProps {}

export interface EventUTextareaProps extends EventUComponentStyleProps, TextareaAutosizeProps {}

export interface EventUPhotoPickerProps extends EventUComponentStyleProps {
  value?: string;
  onClick?: (value?: any) => void;
  onChange?: (value?: string) => void;
  onBlur?: () => void;
}

export interface EventUFormType extends EventUComponentStyleProps {
  name: string;
}
export interface EventUFieldProps extends EventUComponentStyleProps {
  title?: string;
  descTop?: string;
  descLeft?: string;
  descRight?: string;
  required?: boolean;
  check?: boolean;
  checked?: boolean;
}
