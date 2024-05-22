import { ReactComponent as HeartIconUnfilled } from 'assets/icons/ico_heart.svg';
import { ReactComponent as HeartIconFilled } from 'assets/icons/ico_heart_filled.svg';

interface HeartIconProps {
  fill?: boolean;
}

const HeartIcon = ({ fill }: HeartIconProps) => {
  return fill ? <HeartIconFilled /> : <HeartIconUnfilled />;
};

export default HeartIcon;
