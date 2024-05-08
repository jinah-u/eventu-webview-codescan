import { styled } from '@mui/material';
import EventUChip, { EventUChipProps } from 'components/chips/EventUChip';
import { forwardRef } from 'react';

const LabelStyle = styled('label')``;
const InputStyle = styled('input')`
  display: none;
`;
interface StyledChipProps extends EventUChipProps {
  selected?: boolean;
}
const ChipStyle = styled(({ selected, ...props }: StyledChipProps) => <EventUChip {...props} />)`
  ${({ selected, chiptype, theme }) =>
    selected &&
    `color: ${chiptype === 'filled' ? theme.palette.black70.main : theme.palette.black100.main};
    background: ${chiptype === 'filled' ? theme.palette.black2.main : theme.palette.common.white};
    border-color: ${theme.palette.brand50.main};`}
`;

interface ChipRadioProps {
  name: string;
  label: string;
  value: string | number;
  onChange?: (v: string | number) => any;
  onBlur?: () => any;
  checked?: boolean;
  error?: boolean;
}
const ChipRadio = forwardRef<HTMLInputElement, ChipRadioProps>(
  ({ name, label, value, onChange, onBlur, checked, error, ...props }, ref) => {
    return (
      <LabelStyle {...props}>
        <ChipStyle chiptype="filled" label={label} selected={checked} error={error} />
        <InputStyle
          name={name}
          type="radio"
          value={value}
          ref={ref}
          onChange={() => {
            onChange && onChange(value);
            onBlur && onBlur();
          }}
        />
      </LabelStyle>
    );
  },
);

export default ChipRadio;
