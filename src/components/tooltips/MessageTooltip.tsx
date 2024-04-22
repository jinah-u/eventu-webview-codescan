import { Box, Fade, styled } from '@mui/material';
import { ReactComponent as InfoIcon } from 'assets/icons/tooltip_ico_info.svg';
import { ReactComponent as CloseIcon } from 'assets/icons/tooltip_ico_close.svg';
import { EventUTypography, EventUIconBtn } from 'components';
import { messageTooltipStore } from 'stores';

const MessageBox = styled(Box)(({ theme }) => ({
  minWidth: '320px',
  padding: '16px 20px',
  display: 'grid',
  gridTemplateColumns: '20px auto 16px',
  alignItems: 'center',
  gap: '10px',
  background: theme.palette.brand5.main,
  borderRadius: '12px',
}));
const MessageTooltip = () => {
  const { active, message, close } = messageTooltipStore();
  return (
    <Fade in={active}>
      <MessageBox>
        <InfoIcon />
        <EventUTypography typographyKey="body2" colorKey="black60">
          {message}
        </EventUTypography>
        <EventUIconBtn onClick={close}>
          <CloseIcon />
        </EventUIconBtn>
      </MessageBox>
    </Fade>
  );
};
export default MessageTooltip;
