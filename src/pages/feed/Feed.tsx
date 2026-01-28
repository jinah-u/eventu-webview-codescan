import { styled } from '@mui/material';
import React, { useEffect } from 'react';
import FeedScroll from './component/FeedScroll';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import usePrompt from 'hooks/usePrompt';

const FeedContainer = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black90.main,
  minHeight: '100dvh',
}));
const GradientBox = styled('div')<{ position: 'top' | 'bottom' }>(({ position }) => ({
  position: 'fixed',
  top: position === 'top' ? 0 : 'unset',
  bottom: position === 'bottom' ? 0 : 'unset',
  width: '100%',
  height: 'calc((100vh - (100vw * 1.4)) / 2)',
  background: `linear-gradient(${position === 'top' ? 0 : 180}deg, rgba(0, 0, 0, 0.00) 0%, rgba(0, 0, 0, 0.60) 80.43%)`,
  zIndex: 10,
  pointerEvents: 'none',
}));

const Feed = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const { enableBlock, disabledBlock } = usePrompt({
    when: false,
    showModal: false,
  });

  useEffect(() => {
    if (msgService.isWebView) {
      enableBlock();
    }

    return () => {
      if (msgService.isWebView) {
        disabledBlock();
      }
    };
  }, [msgService.isWebView]);

  //firebase analytics 피드탭 페이지 도달시
  React.useEffect(() => {
    logAnalyticsEvent({ eventName: 'view_feed' });
  }, []);

  return (
    <FeedContainer>
      <GradientBox position={'top'} />
      <FeedScroll />
      <GradientBox position={'bottom'} />
    </FeedContainer>
  );
};

export default Feed;
