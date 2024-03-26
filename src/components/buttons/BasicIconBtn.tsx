import { IconButton, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { PropsWithChildren } from 'react';

interface BasicIconBtnProps {
  outline?: boolean;
}
const BasicIconBtn = styled(IconButton)({
  minWidth: 'none',
  padding: 0,
  width: '48px',
  height: '48px',
});
const BaseOutlineIconBtn = styled(BasicIconBtn)({
  borderRadius: '10px',
  border: `1px solid ${eventUColor.black10}`,
});

const EventUIconBtn = ({ children, outline = false }: PropsWithChildren<BasicIconBtnProps>) => {
  return outline ? (
    <BaseOutlineIconBtn>{children}</BaseOutlineIconBtn>
  ) : (
    <BasicIconBtn>{children}</BasicIconBtn>
  );
};
export default EventUIconBtn;
