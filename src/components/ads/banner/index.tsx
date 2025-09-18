import { useGetAd } from 'queries/useAdQuery';
import { type Ad as IAd } from 'types/ad';
import SspBanner from './ssp';
import InternalBanner from './internal';

export type SspVariant = 'banner' | 'nameTag';

interface AdProps {
  placementCd: IAd.PlacementCd;
  sspVariant?: SspVariant;
  style?: React.CSSProperties;
}

const AdBanner = ({ placementCd, sspVariant = 'banner', style }: AdProps) => {
  const ad = useGetAd(placementCd);
  const adData = ad.data?.result;

  if (ad.isLoading) {
    // return <div style={{ height: 1 }}></div>; // scroll 보존을 위한 height: 1
    return <div>ad.loading</div>; // scroll 보존을 위한 height: 1
  }

  if (ad.error) {
    return <div>ad.error occured. {JSON.stringify(ad.error)}</div>;
  }

  if (!adData) {
    return null;
  }

  if (adData.placement.isSsp && window.ReactNativeWebView) {
    return <SspBanner placement={adData.placement} sspVariant={sspVariant} style={style} />;
  }

  if (adData.banner) {
    return <InternalBanner banner={adData.banner} style={style} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', overflow: 'scroll' }}>
      <div>eventu server response: {JSON.stringify(adData)}</div>
      <div>isMobile: {!!window.ReactNativeWebView ? 'true' : 'false'}</div>
    </div>
  );
};

export default AdBanner;
