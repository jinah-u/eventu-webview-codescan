import { Chip, ChipProps, styled } from '@mui/material';
import { PropsWithChildren } from 'react';
type ChipType = 'filled' | 'outlined';
interface ChipStyleProps extends ChipProps {
  error?: boolean;
}
interface EventUChipProps extends Omit<ChipProps, 'variant'> {
  chiptype: ChipType;
  error?: boolean;
}
const ChipStyle = styled(Chip)<ChipStyleProps>(({ theme, error, disabled, variant }) => ({
  color: variant === 'filled' ? theme.palette.black70.main : theme.palette.black40.main,
  background: variant === 'filled' ? theme.palette.black4.main : 'white',
  ':focus': {
    color: variant === 'filled' ? 'white' : theme.palette.black100.main,
    background: variant === 'filled' ? theme.palette.brand50.main : 'white',
    ...(variant === 'outlined' && { borderColor: theme.palette.brand50.main }),
  },
  border: `1px solid ${error ? theme.palette.red.main : theme.palette.black20.main}`,
}));
const EventUChip = ({ chiptype, ...props }: PropsWithChildren<EventUChipProps>) => (
  <ChipStyle variant={chiptype} {...props} />
);
export default EventUChip;
