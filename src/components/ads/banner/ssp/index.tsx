import { usePostMessage } from 'hooks';
import { useImpression } from 'hooks/useImpression';
import { useLoadNativeBanner } from 'hooks/useAdpopcorn';
import useWindowOpenNavigate from 'hooks/useWindowOpenNavigate.hook';
import { useCallback } from 'react';
import { PostMessageService } from 'services';
import { Ad } from 'types/ad';
import { SspVariant } from '..';
import * as S from './index.style';
import { Fade } from '@mui/material';

interface SspBannerProps {
  placement: Ad.Response['placement'];
  sspVariant: SspVariant;
  style?: React.CSSProperties;
}

const SspBanner = ({ placement, sspVariant, style }: SspBannerProps) => {
  const msgService = new PostMessageService();

  const { externalBrowser, logAnalyticsEvent } = usePostMessage(msgService);
  const { openNavigate } = useWindowOpenNavigate();

  const { adResult, instance } = useLoadNativeBanner(
    placement.adpopcornIosPlacementId,
    placement.adpopcornAosPlacementId,
  );
  const isAdExist = !!adResult && !adResult.isNoAd && !!adResult.adData;

  /**
   * handlers
   */
  const handleBannerClick = useCallback(() => {
    if (!isAdExist) {
      return;
    }
    instance.current?.reportClick();
    const landingUrl = adResult.adData.landingURL;
    const isExternalLink = landingUrl.startsWith('http');
    const shouldOpenExternal = isExternalLink && msgService.isWebView;
    logAnalyticsEvent({
      eventName: 'click_banner',
      params: { placement_cd: placement.placementCd, banner_type: 'ssp' },
    });

    shouldOpenExternal ? externalBrowser(landingUrl) : openNavigate(landingUrl);
  }, [
    adResult?.adData?.landingURL,
    externalBrowser,
    instance,
    isAdExist,
    msgService.isWebView,
    openNavigate,
  ]);
  const handleBannerImpressed = useCallback(() => {
    if (!isAdExist) {
      return;
    }
    instance.current?.reportImpression();
  }, [isAdExist, instance]);

  /**
   * renderers
   */
  const renderCustomBanner = () => {
    switch (sspVariant) {
      case 'nameTag':
        return <S.NameTag {...adResult.adData} style={style} />;
      case 'banner':
        return <S.Banner {...adResult.adData} style={style} />;
    }
  };

  const bannerRef = useImpression<HTMLImageElement>({
    onImpression: handleBannerImpressed,
  });

  return isAdExist ? (
    <Fade in={isAdExist} timeout={1000}>
      <div ref={bannerRef} onClick={handleBannerClick}>
        {renderCustomBanner()}
      </div>
    </Fade>
  ) : null;
};

export default SspBanner;
