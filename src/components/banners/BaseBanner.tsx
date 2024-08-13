import * as S from './BaseBanner.style';
import { Swiper, SwiperSlide } from 'swiper/react';
import { CSSProperties, useState } from 'react';
import { Swiper as SwiperType } from 'swiper/types';
import { Autoplay } from 'swiper/modules';
import { Banner } from '../../types/banner';

export interface BaseBannerProps {
  ratio?: { x: number; y: number };
  bannerInfo?: Banner[];
  style?: CSSProperties;
}

const BaseBanner = ({ ratio, bannerInfo, style }: BaseBannerProps) => {
  const [page, setPage] = useState<number>(0);
  const total = bannerInfo?.length;

  const onSlideChange = (swiper: SwiperType) => setPage(swiper.realIndex);

  return (
    <S.Container style={style}>
      {!!bannerInfo && (
        <Swiper onSlideChange={onSlideChange} loop autoplay={{ delay: 3000 }} modules={[Autoplay]}>
          {bannerInfo.map(info => (
            <SwiperSlide key={info.bannerId}>
              <S.Image ratio={ratio} src={info.bannerImgUrl} />
            </SwiperSlide>
          ))}
          {!!total && total > 1 && (
            <S.Pagination>
              {page + 1}/{total}
            </S.Pagination>
          )}
        </Swiper>
      )}
      {!bannerInfo && <S.Image ratio={ratio} isLoading />}
    </S.Container>
  );
};

export default BaseBanner;
