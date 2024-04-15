import { ReactComponent as ActiveBellIcon } from 'assets/icons/secondary_ico_bell.svg';
import { ReactComponent as DisabledBellIcon } from 'assets/icons/secondary_ico_bell_disabled.svg';
interface BellIconProps {
  disabled?: boolean;
}
const BellIcon = ({ disabled = false }: BellIconProps) =>
  disabled ? <DisabledBellIcon /> : <ActiveBellIcon />;
export default BellIcon;
