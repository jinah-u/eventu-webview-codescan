import { Dialog } from '@mui/material';
import DaumPostcodeEmbed from 'react-daum-postcode';

export type DaumResponse = { addressMain: string; postNum: string };

export interface DaumPostProps {
  open: boolean;
  onClose?: () => void;
  onComplete?: (params: DaumResponse) => void;
}
const DaumPost = ({ open, onClose, onComplete }: DaumPostProps) => {
  const handleClose = () => {
    onClose && onClose();
  };

  const handleComplete = (data: any) => {
    let fullAddress = data.address;
    let extraAddress = '';

    if (data.addressType === 'R') {
      if (data.bname !== '') {
        extraAddress += data.bname;
      }
      if (data.buildingName !== '') {
        extraAddress += extraAddress !== '' ? `, ${data.buildingName}` : data.buildingName;
      }
      fullAddress += extraAddress !== '' ? ` (${extraAddress})` : '';
    }

    const postNum = data.zonecode;

    onComplete && onComplete({ addressMain: fullAddress, postNum: postNum });
    onClose && onClose();
  };

  return (
    <Dialog onClose={handleClose} open={open} fullScreen>
      <DaumPostcodeEmbed onComplete={handleComplete} style={{ width: '100%', height: '100%' }} />
    </Dialog>
  );
};

export default DaumPost;
