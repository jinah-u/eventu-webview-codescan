import { ReactComponent as Alert } from 'assets/icons/ico_alert.svg';
import { ReactComponent as AlertOff } from 'assets/icons/ico_alert_off.svg';

interface AlertIconProps {
  off?: boolean;
}
const AlertIcon = ({ off }: AlertIconProps) => (!off ? <Alert /> : <AlertOff />);
export default AlertIcon;
