import { Chip, ChipProps, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { CSSProperties } from 'react';

type ChipType =
  | 'filled'
  | 'filled2'
  | 'filled3'
  | 'filled4'
  | 'filled5'
  | 'outlined'
  | 'outlinedPoint'
  | 'outlinedRound';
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
  filled4: {
    default: {
      color: eventUColor.white,
      backgroundColor: eventUColor.black100,
      fontWeight: 700,
      fontFamily: 'Roboto',
      fontSize: 18,
    },
    pressed: {
      color: eventUColor.white,
      backgroundColor: eventUColor.black100,
    },
  },
  filled5: {
    default: {
      color: eventUColor.white,
      backgroundColor: eventUColor.brand50,
      fontWeight: 700,
      fontFamily: 'Roboto',
      fontSize: 18,
    },
    pressed: {
      color: eventUColor.white,
      backgroundColor: eventUColor.brand50,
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
  outlinedPoint: {
    default: {
      color: eventUColor.white,
      backgroundColor: eventUColor.brand50,
      border: `1px solid ${eventUColor.brand50}`,
      fontWeight: 700,
      fontFamily: 'Roboto',
      fontSize: 12,
      height: 'auto',
    },
  },
  outlinedRound: {
    default: {
      backgroundColor: eventUColor.black2,
      borderRadius: '100px',
    },
  },
};

interface EventUChipProps extends Omit<ChipProps, 'variant'> {
  chiptype: ChipType;
  selected?: boolean;
  disabled?: boolean;
  error?: boolean;
  disablePressEffect?: boolean;
}

const EventUChip = styled(Chip, {
  shouldForwardProp: prop => !['error', 'disablePressEffect'].includes(prop as string),
})<EventUChipProps>(({ theme, chiptype, selected, disabled, error, disablePressEffect }) => ({
  ...theme.typography.body3,
  ...chipStyles[chiptype].default,
  ...(selected && chipStyles[chiptype]?.selected),
  ...(disabled && chipStyles[chiptype]?.disabled),
  ...(error && chipStyles[chiptype]?.error),
  ...(!disablePressEffect &&
    chipStyles[chiptype]?.pressed && { ':active': chipStyles[chiptype].pressed }),
  ...(chiptype === 'outlinedPoint' && {
    '& .MuiChip-label': {
      paddingLeft: '4px',
      paddingRight: '4px',
    },
  }),
}));

export default EventUChip;
