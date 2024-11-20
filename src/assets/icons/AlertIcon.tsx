import { ReactComponent as Alert } from 'assets/icons/ico_alert.svg';
import { ReactComponent as AlertOff } from 'assets/icons/ico_alert_off.svg';

interface AlertIconProps {
  off?: boolean;
}

const AlertIcon = ({ off }: AlertIconProps) =>
  !off ? (
    <Alert style={{ width: '20px', height: '20px' }} />
  ) : (
    <AlertOff style={{ width: '20px', height: '20px' }} />
  );

export default AlertIcon;
