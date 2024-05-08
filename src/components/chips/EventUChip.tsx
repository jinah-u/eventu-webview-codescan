import { Chip, ChipProps, styled } from '@mui/material';
import { PropsWithChildren } from 'react';
type ChipType = 'filled' | 'outlined';
interface ChipStyleProps extends ChipProps {
  error?: boolean;
}
export interface EventUChipProps extends Omit<ChipProps, 'variant'> {
  chiptype: ChipType;
  error?: boolean;
}
const ChipStyle = styled(({ error, ...props }: ChipStyleProps) => <Chip {...props}></Chip>)(
  ({ theme, error, variant }) => ({
    ...theme.typography.body3,
    color: variant === 'filled' ? theme.palette.black70.main : theme.palette.black40.main,
    background: variant === 'filled' ? theme.palette.black2.main : 'white',
    ':focus': {
      color: variant === 'filled' ? theme.palette.black70.main : theme.palette.black100.main,
      background: variant === 'filled' ? theme.palette.black2.main : theme.palette.common.white,
      borderColor: theme.palette.brand50.main,
    },
    border: `1px solid ${error ? theme.palette.red.main : variant === 'filled' ? theme.palette.black2.main : theme.palette.black20.main}`,
  }),
);
const EventUChip = ({ chiptype, ...props }: PropsWithChildren<EventUChipProps>) => (
  <ChipStyle variant={chiptype} {...props} />
);

export default EventUChip;
