import { styled } from '@mui/material';
import { PropsWithChildren } from 'react';

interface RotateProps extends PropsWithChildren {
  isRotate?: boolean;
  degree?: number;
  millis?: number;
}

const S = {
  Rotate: styled(({ isRotate, degree, millis, ...props }: RotateProps) => <div {...props} />)`
    transform: rotate(${props => (props.isRotate ? props.degree || 180 : 0)}deg);
    transition: transform ${props => props.millis || 0}ms ease;
  `,
};

const Rotate = (props: RotateProps) => {
  return <S.Rotate {...props}>{props.children}</S.Rotate>;
};

export default Rotate;
