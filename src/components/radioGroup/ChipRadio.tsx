import { styled } from '@mui/material';
import EventUChip, { EventUChipProps } from 'components/chips/EventUChip';
import { EventUComponentStyleProps } from 'components/forms/fromType';
import { ComponentProps, forwardRef } from 'react';

const LabelStyle = styled('label')``;
const InputStyle = styled('input')`
  width: 0;
  height: 0;
  margin: 0;
`;
interface StyledChipProps extends EventUChipProps {
  selected?: boolean;
}
const ChipStyle = styled(({ selected, ...props }: StyledChipProps) => <EventUChip {...props} />)`
  pointer-events: none;

  ${({ selected, chiptype, theme }) =>
    selected &&
    `color: ${chiptype === 'filled' ? theme.palette.black70.main : theme.palette.black100.main};
    background: ${chiptype === 'filled' ? theme.palette.black2.main : theme.palette.common.white};
    border-color: ${theme.palette.brand50.main};`}
`;

interface ChipRadioProps extends ComponentProps<'input'>, EventUComponentStyleProps {
  label: string;
  selected?: boolean;
}
const ChipRadio = forwardRef<HTMLInputElement, ChipRadioProps>(
  ({ style, label, selected, error, ...props }, ref) => {
    return (
      <LabelStyle style={style}>
        <InputStyle type="radio" {...props} ref={ref} />
        <ChipStyle chiptype="filled" label={label} selected={selected} error={error} />
      </LabelStyle>
    );
  },
);

export default ChipRadio;
