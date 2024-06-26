import { Skeleton, styled } from '@mui/material';

interface ImageProps extends React.ComponentProps<'img'> {
  ratio: {
    x: number;
    y: number;
  };
  isLoading?: boolean;
}
interface ImageContainerProps extends Pick<ImageProps, 'ratio'> {}

const S = {
  ImageContainer: styled('div')<ImageContainerProps>`
    position: relative;
    padding-bottom: ${({ ratio }) => ((ratio.y / ratio.x) * 100).toFixed(2)}%;
    overflow: hidden;
  `,
  Image: styled('img')`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  `,
  Skeleton: styled(Skeleton)`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  `,
};

const AspectRatioImage = ({ ratio, isLoading, style, ...props }: ImageProps) => {
  return (
    <S.ImageContainer ratio={ratio} style={style}>
      {!isLoading ? <S.Image {...props} /> : <S.Skeleton variant="rectangular" />}
    </S.ImageContainer>
  );
};

export default AspectRatioImage;
