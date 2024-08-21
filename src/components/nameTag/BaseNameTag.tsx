import { styled } from '@mui/material';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { PropsWithChildren } from 'react';
import { ReactComponent as GiftImage } from 'assets/images/pages/gift.svg';
import { eventUColor } from 'constants/colors';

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
    overflow: hidden;
    flex-shrink: 0;
  `,

  ThumbnailContainer2: styled('div')`
    width: 52px;
    height: 52px;
    border-radius: 20px;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    flex-shrink: 0;
  `,

  Thumbnail: styled(AspectRatioImage)``,
  ContentContainer: styled('div')`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  `,

  ContentContainer2: styled('div')`
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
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
      {!imageUrl && <GiftImage style={{ backgroundColor: eventUColor.brand5 }} />}
    </S.ThumbnailContainer>
    <S.ContentContainer>{children}</S.ContentContainer>
  </S.Container>
);

export const BaseNameTag2 = ({ imageUrl, onClickImage, children }: BaseNameTagProps) => (
  <S.Container>
    <S.ThumbnailContainer2 onClick={onClickImage}>
      {!!imageUrl && <S.Thumbnail ratio={{ x: 1, y: 1 }} src={imageUrl} />}
      {!imageUrl && <GiftImage style={{ backgroundColor: eventUColor.brand5 }} />}
    </S.ThumbnailContainer2>
    <S.ContentContainer2>{children}</S.ContentContainer2>
  </S.Container>
);
