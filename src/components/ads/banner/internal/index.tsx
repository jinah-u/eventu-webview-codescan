import { Fade, styled } from '@mui/material';
import { usePostMessage } from 'hooks';
import { useImpression } from 'hooks/useImpression';
import useWindowOpenNavigate from 'hooks/useWindowOpenNavigate.hook';
import { useCallback } from 'react';
import { PostMessageService } from 'services';
import { Ad } from 'types/ad';

const Image = styled('img')(() => ({
  display: 'block',
  width: '100%',
  height: 'auto',
}));

interface InternalBannerProps {
  banner: Ad.Response['banner'];
  style?: React.CSSProperties;
}

const msgService = new PostMessageService();

const InternalBanner = ({
  banner: { bannerId, bannerImgUrl, linkUrl },
  style,
}: InternalBannerProps) => {
  const { logAdEvent, externalBrowser } = usePostMessage(msgService);
  const { openNavigate } = useWindowOpenNavigate();
  const isExist = bannerId && bannerImgUrl && linkUrl;

  const handleImpression = useCallback(() => {
    logAdEvent({ type: 'impression', bannerId });
  }, [logAdEvent, bannerId]);

  const handleClick = useCallback(() => {
    if (!linkUrl) return;
    logAdEvent({ type: 'click', bannerId });

    const isExternalLink = linkUrl.startsWith('http');
    const shouldOpenExternal = isExternalLink && msgService.isWebView;
    shouldOpenExternal ? externalBrowser(linkUrl) : openNavigate(linkUrl);
  }, [bannerId, externalBrowser, linkUrl, logAdEvent, openNavigate]);

  const bannerRef = useImpression<HTMLDivElement>({ onImpression: handleImpression });

  return isExist ? (
    <Fade in timeout={1000}>
      <div ref={bannerRef} style={style}>
        <Image src={bannerImgUrl} alt={bannerId.toString()} onClick={handleClick} />
      </div>
    </Fade>
  ) : null;
};

export default InternalBanner;
