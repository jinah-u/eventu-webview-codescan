import { styled } from '@mui/material';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { PropsWithChildren } from 'react';
import { ReactComponent as GiftImage } from 'assets/images/pages/gift.svg';

const S = {
  Container: styled('div')`
    display: flex;
    gap: 20px;
  `,
  ThumbnailContainer: styled('div')`
    width: 100px;
    height: 100px;
    border-radius: 20px;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.1);
  `,
  Thumbnail: styled(AspectRatioImage)`
    border-radius: 20px;
  `,
  ContentContainer: styled('div')`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  `,
};

export interface BaseNameTagProps extends PropsWithChildren {
  imageUrl?: string;
  onClickImage?: () => unknown;
}
export const BaseNameTag = ({ imageUrl, onClickImage, children }: BaseNameTagProps) => (
  <S.Container>
    <S.ThumbnailContainer onClick={onClickImage}>
      {!!imageUrl && <S.Thumbnail ratio={{ x: 1, y: 1 }} src={imageUrl} />}
      {!imageUrl && <GiftImage />}
    </S.ThumbnailContainer>
    <S.ContentContainer>{children}</S.ContentContainer>
  </S.Container>
);
