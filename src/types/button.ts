import { EventUColors } from 'constants/colors';

namespace Button {
  export type EventUButtonType =
    | 'primaryFilled'
    | 'primaryOutline'
    | 'secondaryFilled'
    | 'secondaryOutlineBrand50'
    | 'secondaryOutlineBlack90'
    | 'secondaryOutlineGray'
    | 'secondaryRoundSqure'
    | 'text';
  export interface BtnProps {
    height: string;
    borderRadius: string;
    padding: string;
    color: keyof EventUColors;
    variant: 'contained' | 'outlined' | 'text';
    disabled: {
      color: keyof EventUColors;
      backgroundColor?: keyof EventUColors;
    };
    fontSize?: string;
    fontWeight?: number;
    width?: string;
    gap?: string;
  }
  export type EventUBtnStyleRecord = Record<EventUButtonType, BtnProps>;
}
export default Button;
