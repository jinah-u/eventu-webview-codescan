import { styled } from '@mui/material';
import { EventUTypography } from 'components';
import { RefCallback } from 'react';

interface LabelStyleProps {
  checked?: boolean;
}
const LabelStyle = styled('label')<LabelStyleProps>`
  width: 100%;
  padding: 16px 8px;
  border: 1px solid #000;
  border-radius: 12px;
  text-align: center;
  border: 1px solid
    ${({ checked, theme }) => (checked ? theme.palette.brand50.main : theme.palette.black20.main)};
`;
const InputStyle = styled('input')`
  width: 0;
  height: 0;
`;

interface FatRadioProps {
  name: string;
  label: string;
  checked?: boolean;
  value: string | number;
  onChange?: (v?: string | number) => any;
  onBlur?: (v?: string | number) => any;
  ref?: RefCallback<HTMLElement>;
}
const FatRadio = ({ name, label, value, onChange, onBlur, checked, ...props }: FatRadioProps) => {
  return (
    <LabelStyle checked={checked} {...props}>
      <EventUTypography typographyKey="body1" colorKey={checked ? 'black100' : 'black40'}>
        {label}
      </EventUTypography>
      <InputStyle
        name={name}
        type="radio"
        value={value}
        onChange={() => {
          onChange && onChange(value);
          onBlur && onBlur(value);
        }}
      />
    </LabelStyle>
  );
};

export default FatRadio;
