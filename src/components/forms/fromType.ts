import { ButtonProps } from '@mui/material';
import { ComponentProps } from 'react';
import { TextareaAutosizeProps } from 'react-textarea-autosize';

export interface EventUComponentStyleProps {
  error?: boolean;
  correct?: boolean;
  defaultText?: boolean;
}
export interface EventUSelectStyleProps extends EventUComponentStyleProps {
  selected?: boolean;
}
export interface EventUSelectProps extends EventUSelectStyleProps, ButtonProps {
  placeholder?: string;
}

export interface EventUInputProps extends EventUComponentStyleProps, ComponentProps<'input'> {}

export interface EventUTextareaProps extends EventUComponentStyleProps, TextareaAutosizeProps {}

export interface EventUPhotoPickerProps extends EventUComponentStyleProps {
  value?: string;
  onClick?: (value?: any) => void;
  onChange?: (value?: string) => void;
  onBlur?: () => void;
  isLoading?: boolean;
}

export interface EventUHtmlSelectProps extends EventUComponentStyleProps, ComponentProps<'select'> {
  options: { label: string; value: string | number }[];
}
export interface EventUHtmlDatePickerProps
  extends EventUComponentStyleProps,
    ComponentProps<'input'> {}

export interface EventUFormType extends EventUComponentStyleProps {
  name: string;
}
export interface EventUFieldProps extends EventUComponentStyleProps {
  title?: string;
  descTop?: string;
  descLeft?: string;
  descRight?: string;
  checked?: boolean;
  light?: boolean;
}
