import { styled } from '@mui/material';
import { PropsWithChildren } from 'react';

interface RotateProps extends PropsWithChildren {
  in?: boolean;
  reverse?: boolean;
  millis?: number;
}

const S = {
  Rotate: styled((props: RotateProps) => <div {...props}></div>)`
    transform: rotate(${props => props.reverse && '-'}${props => (props.in ? 0 : 180)}deg);
    transition: transform ${props => props.millis || 0}ms ease;
  `,
};

const Rotate = (props: RotateProps) => {
  return <S.Rotate {...props}>{props.children}</S.Rotate>;
};

export default Rotate;
