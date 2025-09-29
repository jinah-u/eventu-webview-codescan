import { Skeleton, styled } from '@mui/material';
import { CSSProperties } from 'react';

interface AspectRatioImageProps extends React.ComponentProps<'img'> {
  ratio?: {
    x: number;
    y: number;
  };
  isLoading?: boolean;
  objectFit?: CSSProperties['objectFit'];
  objectPosition?: CSSProperties['objectPosition'];
  isOverlay?: boolean;
}
interface ImageContainerProps extends Pick<AspectRatioImageProps, 'ratio' | 'isOverlay'> {}
interface ImageProps extends Pick<AspectRatioImageProps, 'objectFit' | 'objectPosition'> {}

const S = {
  ImageContainer: styled('div')<ImageContainerProps>`
    position: relative;
    padding-bottom: ${({ ratio }) => !!ratio && ((ratio.y / ratio.x) * 100).toFixed(2)}%;
    overflow: hidden;
    
    ${({ isOverlay }) =>
      isOverlay &&
      `
        &::before {
          content: '';
          position: absolute;
          inset: 0;

          background: rgba(0, 0, 0, 0.50);
          z-index: 1;

          pointer-events: none; 
        }
      `}}
    
  `,
  Image: styled('img')<ImageProps>`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    ${({ objectFit }) => !!objectFit && `object-fit: ${objectFit};`}
    ${({ objectPosition }) => !!objectPosition && `object-position: ${objectPosition};`}
  `,
  Skeleton: styled(Skeleton)`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  `,
};

const AspectRatioImage = ({
  ratio,
  isOverlay,
  isLoading,
  style,
  ...props
}: AspectRatioImageProps) => {
  return (
    <S.ImageContainer ratio={ratio} isOverlay={isOverlay} style={style}>
      {!isLoading ? <S.Image {...props} /> : <S.Skeleton variant="rectangular" />}
    </S.ImageContainer>
  );
};

export default AspectRatioImage;
