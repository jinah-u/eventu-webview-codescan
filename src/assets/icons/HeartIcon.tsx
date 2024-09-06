import { ReactComponent as Heart } from 'assets/icons/ico_heart.svg';
import { ReactComponent as HeartFilled } from 'assets/icons/ico_heart_filled.svg';

interface Props {
  filled?: boolean;
}
export const HeartIcon = ({ filled }: Props) => (filled ? <HeartFilled /> : <Heart />);
