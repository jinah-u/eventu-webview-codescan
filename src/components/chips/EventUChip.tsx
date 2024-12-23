import { Chip, ChipProps, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { CSSProperties } from 'react';

type ChipType = 'filled' | 'filled2' | 'filled3' | 'outlined';
type ChipStyle = {
  default: CSSProperties;
  pressed?: CSSProperties;
  selected?: CSSProperties;
  disabled?: CSSProperties;
  error?: CSSProperties;
};

const chipStyles: Record<ChipType, ChipStyle> = {
  filled: {
    default: {
      color: eventUColor.black70,
      backgroundColor: eventUColor.black2,
      border: `1px solid ${eventUColor.black2}`,
    },
    pressed: {
      color: eventUColor.brand50,
      backgroundColor: eventUColor.white,
      border: `1px solid ${eventUColor.brand50}`,
    },
    selected: {
      color: eventUColor.brand50,
      backgroundColor: eventUColor.white,
      border: `1px solid ${eventUColor.brand50}`,
    },
    disabled: {
      color: eventUColor.black20,
      backgroundColor: eventUColor.black4,
      border: `1px solid ${eventUColor.black4}`,
    },
    error: {
      color: eventUColor.red50,
      backgroundColor: eventUColor.white,
      border: `1px solid ${eventUColor.red50}`,
    },
  },
  filled2: {
    default: {
      color: eventUColor.brand50,
      backgroundColor: eventUColor.white,
      boxShadow: `0px 0px 4px 0px rgba(0, 0, 0, 0.15)`,
    },
    pressed: {
      color: eventUColor.brand50,
      backgroundColor: eventUColor.brand5,
    },
  },
  filled3: {
    default: {
      color: eventUColor.brand50,
      backgroundColor: eventUColor.brand5,
    },
    pressed: {
      color: eventUColor.brand50,
      backgroundColor: eventUColor.brand20,
    },
  },
  outlined: {
    default: {
      color: eventUColor.black40,
      backgroundColor: eventUColor.white,
      border: `1px solid ${eventUColor.black20}`,
    },
    pressed: {
      color: eventUColor.black100,
      backgroundColor: eventUColor.white,
      border: `1px solid ${eventUColor.brand50}`,
    },
    selected: {
      color: eventUColor.black100,
      backgroundColor: eventUColor.white,
      border: `1px solid ${eventUColor.brand50}`,
    },
    disabled: {
      color: eventUColor.black70,
      backgroundColor: eventUColor.white,
      border: `1px solid ${eventUColor.black2}`,
    },
    error: {
      color: eventUColor.black20,
      backgroundColor: eventUColor.white,
      border: `1px solid ${eventUColor.black20}`,
    },
  },
};

interface EventUChipProps extends Omit<ChipProps, 'variant'> {
  chiptype: ChipType;
  selected?: boolean;
  disabled?: boolean;
  error?: boolean;
  disablePointerEvent?: boolean;
}

const EventUChip = styled(Chip, {
  shouldForwardProp: prop => !['error', 'disablePointerEvent'].includes(prop as string),
})<EventUChipProps>(({ theme, chiptype, selected, disabled, error, disablePointerEvent }) => ({
  ...theme.typography.body3,
  ...chipStyles[chiptype].default,
  ...(() => selected && chipStyles[chiptype]?.selected)(),
  ...(() => disabled && chipStyles[chiptype]?.disabled)(),
  ...(() => error && chipStyles[chiptype]?.error)(),
  ...(chipStyles[chiptype]?.pressed && { ':active': chipStyles[chiptype].pressed }),
  pointerEvents: disablePointerEvent ? 'none' : 'auto',
}));

export default EventUChip;
