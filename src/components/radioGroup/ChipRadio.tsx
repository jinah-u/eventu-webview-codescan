import { styled } from '@mui/material';
import EventUChip from 'components/chips/EventUChip';
import { EventUComponentStyleProps } from 'components/forms/fromType';
import { ComponentProps, forwardRef } from 'react';

const S = {
  Label: styled('label')({}),
  Input: styled('input')({
    width: 0,
    height: 0,
    margin: 0,
  }),
  Chip: styled(EventUChip)({}),
};

interface ChipRadioProps extends ComponentProps<'input'>, EventUComponentStyleProps {
  label: string;
  selected?: boolean;
}
const ChipRadio = forwardRef<HTMLInputElement, ChipRadioProps>(
  ({ style, label, selected, error, ...props }, ref) => {
    return (
      <S.Label style={style}>
        <S.Input type="radio" {...props} ref={ref} />
        <S.Chip
          chiptype="filled"
          label={label}
          selected={selected}
          error={error}
          disablePressEffect
        />
      </S.Label>
    );
  },
);

export default ChipRadio;
