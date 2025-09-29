import * as S from './BaseBanner.style';
import { Swiper, SwiperSlide } from 'swiper/react';
import { CSSProperties, useState } from 'react';
import { Swiper as SwiperType } from 'swiper/types';
import { Autoplay } from 'swiper/modules';
import { Banner } from 'types';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import useWindowOpenNavigate from '../../hooks/useWindowOpenNavigate.hook';

export interface BaseBannerProps {
  ratio?: { x: number; y: number };
  bannerInfo?: Banner.Common[];
  style?: CSSProperties;
  isAllowEmpty?: boolean;
  isOverlay?: boolean;
  logAnalyticsEventName?: string;
}

const EmptyBanner = (props: { ratio?: { x: number; y: number } }) => (
  <S.Image ratio={props.ratio} isLoading />
);

const BaseBanner = ({
  ratio,
  bannerInfo,
  style,
  isAllowEmpty,
  isOverlay,
  logAnalyticsEventName,
}: BaseBannerProps) => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const service = new PostMessageService();
  const { externalBrowser } = usePostMessage(service);

  const [page, setPage] = useState<number>(0);
  const total = bannerInfo?.length;

  const onSlideChange = (swiper: SwiperType) => setPage(swiper.realIndex);
  const { openNavigate } = useWindowOpenNavigate();

  const handleClick = (link: string) => {
    if (link.length === 0) {
      return;
    }

    const isExternalLink = link.startsWith('http');

    if (isExternalLink) {
      if (service.isWebView) {
        externalBrowser(link);
      } else {
        openNavigate(link);
      }
    } else {
      openNavigate(link);
    }
  };

  return (
    <S.Container style={style}>
      {!!bannerInfo &&
        (isAllowEmpty && bannerInfo.length === 0 ? (
          <EmptyBanner ratio={ratio} />
        ) : (
          <Swiper
            onSlideChange={onSlideChange}
            loop={bannerInfo && bannerInfo.length > 1}
            autoplay={{ delay: 3000 }}
            modules={[Autoplay]}>
            {bannerInfo.map(info => (
              <SwiperSlide key={info.bannerId}>
                <S.Image
                  ratio={ratio}
                  isOverlay={isOverlay}
                  src={info.bannerImgUrl}
                  onClick={() => {
                    logAnalyticsEventName &&
                      logAnalyticsEvent({
                        eventName: logAnalyticsEventName,
                        params: { banner: info.bannerNm },
                      });
                    info.linkUrl && handleClick(info.linkUrl);
                  }}
                  alt={info.bannerNm}
                />
              </SwiperSlide>
            ))}
            {!!total && total > 1 && (
              <S.Pagination>
                {page + 1}/{total}
              </S.Pagination>
            )}
          </Swiper>
        ))}
      {!bannerInfo && <S.Image ratio={ratio} isLoading alt={'로딩중인 이미지'} />}
    </S.Container>
  );
};

export default BaseBanner;
