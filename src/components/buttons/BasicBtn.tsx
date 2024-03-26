import styled from '@emotion/styled';
import { Button, ButtonProps } from '@mui/material';
import { EventUColors } from 'constants/colors';
import { PropsWithChildren } from 'react';

type EventUButtonType =
  | 'primaryFilled'
  | 'primaryOutline'
  | 'secondaryFilled'
  | 'secondaryOutlineBrand50'
  | 'secondaryOutlineBlack90'
  | 'secondaryOutlineGray'
  | 'secondaryRoundSqure';
interface BtnProps {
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
type EventUBtnStyleRecord = Record<EventUButtonType, BtnProps>;
const eventUBtnStyles: EventUBtnStyleRecord = {
  primaryFilled: {
    fontSize: '16px',
    fontWeight: 700,
    height: '56px',
    borderRadius: '12px',
    padding: '0 12px',
    color: 'brand50',
    variant: 'contained',
    disabled: {
      color: 'black30',
      backgroundColor: 'black30',
    },
    gap: '4px',
  },
  primaryOutline: {
    fontSize: '16px',
    fontWeight: 700,
    height: '56px',
    borderRadius: '12px',
    padding: '0 12px',
    color: 'brand50',
    variant: 'outlined',
    disabled: {
      color: 'black30',
    },
    gap: '4px',
  },
  secondaryOutlineBrand50: {
    fontSize: '12px',
    fontWeight: 400,
    height: '30px',
    borderRadius: '40px',
    padding: '0 12px',
    color: 'brand50',
    variant: 'outlined',
    disabled: {
      color: 'black30',
    },
    gap: '4px',
  },
  secondaryOutlineBlack90: {
    fontSize: '14px',
    fontWeight: 500,
    height: '38px',
    borderRadius: '40px',
    padding: '0 16px',
    color: 'black90',
    variant: 'outlined',
    disabled: {
      color: 'black30',
    },
    gap: '6px',
  },
  secondaryOutlineGray: {
    fontSize: '12px',
    fontWeight: 400,
    height: '30px',
    borderRadius: '40px',
    padding: '0 12px',
    color: 'black90',
    variant: 'outlined',
    disabled: {
      color: 'black30',
    },
    gap: '4px',
  },
  secondaryFilled: {
    fontSize: '12px',
    fontWeight: 400,
    height: '38px',
    padding: '0 16px',
    borderRadius: '10px',
    color: 'brand5',
    variant: 'contained',
    disabled: {
      color: 'black30',
      backgroundColor: 'black30',
    },
  },
  secondaryRoundSqure: {
    width: '100px',
    height: '100px',
    padding: '0px 8px',
    borderRadius: '20px',
    color: 'brand5',
    variant: 'contained',
    disabled: {
      color: 'black30',
      backgroundColor: 'black30',
    },
  },
};

interface BasicBtnProps {
  buttonType: EventUButtonType;
}
const BasicBtn = styled(Button)<BasicBtnProps>(({ buttonType }) => ({
  fontSize: eventUBtnStyles[buttonType].fontSize,
  fontWeight: eventUBtnStyles[buttonType].fontWeight,
  fontFamily: 'Noto Sans KR',
  height: eventUBtnStyles[buttonType].height,
  borderRadius: eventUBtnStyles[buttonType].borderRadius,
  padding: eventUBtnStyles[buttonType].padding,
  ...(eventUBtnStyles[buttonType].width && { width: eventUBtnStyles[buttonType].width }),
  ...(eventUBtnStyles[buttonType].gap && { gap: eventUBtnStyles[buttonType].gap }),
}));
interface EventUBtnProps extends Pick<ButtonProps, 'fullWidth' | 'disabled'> {
  buttonType: EventUButtonType;
}
const EventUBtn = ({
  children,
  buttonType = 'primaryFilled',
  ...props
}: PropsWithChildren<EventUBtnProps>) => (
  <BasicBtn
    buttonType={buttonType}
    variant={eventUBtnStyles[buttonType].variant}
    color={eventUBtnStyles[buttonType].color}
    {...props}>
    {children}
  </BasicBtn>
);
export default EventUBtn;
