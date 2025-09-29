import { usePostMessage } from 'hooks';
import { useImpression } from 'hooks/useImpression';
import { useLoadNativeBanner } from 'hooks/useAdpopcorn';
import useWindowOpenNavigate from 'hooks/useWindowOpenNavigate.hook';
import { useCallback } from 'react';
import { PostMessageService } from 'services';
import { Ad } from 'types/ad';
import { SspVariant } from '..';
import * as S from './index.style';

interface SspBannerProps {
  placement: Ad.Response['placement'];
  sspVariant: SspVariant;
  style?: React.CSSProperties;
}

const SspBanner = ({ placement, sspVariant, style }: SspBannerProps) => {
  const msgService = new PostMessageService();

  const { externalBrowser } = usePostMessage(msgService);
  const { openNavigate } = useWindowOpenNavigate();

  const { adResult, instance } = useLoadNativeBanner(
    placement.adpopcornIosPlacementId,
    placement.adpopcornAosPlacementId,
  );
  const isAdExist = adResult && !adResult.isNoAd && adResult.adData;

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
    if (!adResult) {
      return <div style={{ height: 1 }} />;
    }
    if (!isAdExist) {
      return (
        <div style={{ overflow: 'scroll' }}>
          response from adpopcorn: {JSON.stringify(adResult)}
        </div>
      );
    }

    switch (sspVariant) {
      case 'nameTag':
        return <S.NameTag {...adResult.adData} onClick={handleBannerClick} style={style} />;
      case 'banner':
        return <S.Banner {...adResult.adData} onClick={handleBannerClick} style={style} />;
    }
  };

  const bannerRef = useImpression<HTMLImageElement>({
    onImpression: handleBannerImpressed,
  });

  return (
    <div ref={bannerRef} onClick={handleBannerClick}>
      {renderCustomBanner()}
    </div>
  );
};

export default SspBanner;
