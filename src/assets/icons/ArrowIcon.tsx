import { ReactComponent as TailArrowRightIcon } from 'assets/icons/ico_tail_arrow_right.svg';
import { ReactComponent as TailArrowLeftIcon } from 'assets/icons/ico_tail_arrow_left.svg';
import { ReactComponent as ArrowRightIcon } from 'assets/icons/ico_arrow_right.svg';
import { ReactComponent as ArrowLeftIcon } from 'assets/icons/ico_arrow_left.svg';
import { CSSProperties } from 'react';

interface ArrowIconProps extends React.SVGProps<SVGSVGElement> {
  tail?: boolean;
  arrowLeft?: boolean;
  style?: CSSProperties;
}

export const ArrowIcon = ({ tail, arrowLeft, display = 'block', ...props }: ArrowIconProps) => {
  return (
    <>
      {tail && arrowLeft && <TailArrowLeftIcon display={display} {...props} />}
      {tail && !arrowLeft && <TailArrowRightIcon display={display} {...props} />}
      {!tail && arrowLeft && <ArrowLeftIcon display={display} {...props} />}
      {!tail && !arrowLeft && <ArrowRightIcon display={display} {...props} />}
    </>
  );
};
