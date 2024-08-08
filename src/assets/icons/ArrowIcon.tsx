import { ReactComponent as TailArrowRightIcon } from 'assets/icons/ico_tail_arrow_right.svg';
import { ReactComponent as TailArrowLeftIcon } from 'assets/icons/ico_tail_arrow_left.svg';
import { ReactComponent as ArrowRightIcon } from 'assets/icons/ico_arrow_right.svg';
import { ReactComponent as ArrowLeftIcon } from 'assets/icons/ico_arrow_left.svg';
import { styled } from '@mui/material';

interface ArrowIconProps extends React.SVGProps<SVGSVGElement> {
  tail?: boolean;
  arrowLeft?: boolean;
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

const CircleArrowStyle = {
  Wrapper: styled('span')(({ theme }) => ({
    borderRadius: 50,
    padding: 10,
    backgroundColor: theme.palette.white.main,
    border: `1px solid ${theme.palette.brand50.main}`,
    boxShadow: `0px 0px 4px 0px #7910E126`,
  })),
};

export const CircleArrowIcon = ({ tail, arrowLeft, ...props }: ArrowIconProps) => {
  return (
    <CircleArrowStyle.Wrapper>
      <ArrowIcon tail={tail} arrowLeft={arrowLeft} {...props} />
    </CircleArrowStyle.Wrapper>
  );
};
