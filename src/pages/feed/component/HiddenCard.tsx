import { styled } from '@mui/material';
import React, { useState } from 'react';
import DefaultHiddenCard from './DefaultHiddenCard';
import { Feed } from 'types';
import LottieHiddenCard from './LottieHiddenCard';
import { PostMessageService } from '../../../services';
import { useGetFeedBanner } from '../../../queries/useBannerrQuery';
import { snackbarStore } from '../../../stores';
import usePostMessageHook from '../../../hooks/usePostMessage.hook';
import usePostMessage from '../../../hooks/usePostMessage.hook';
import useWindowOpenNavigate from '../../../hooks/useWindowOpenNavigate.hook';
import useLock from '../../../hooks/useLock.hook';

interface HiddenCardProps {
  hiddenCard: Feed.HiddenCardItem;
  hiddenCardDatas: { [p: string]: Feed.HiddenCardItem };
  setHiddenCardDatas: React.Dispatch<React.SetStateAction<{ [p: string]: Feed.HiddenCardItem }>>;
  activeIndex: number;
  scrollDirection: 'up' | 'down' | null;
  swiperRef: React.MutableRefObject<any>;
  index: number;
}

const HiddenCardWrapper = styled('div')({
  padding: '0 8px',
});
const HiddenCardContainer = styled('div')({
  display: 'flex',
  alignItems: 'center',
  height: 'calc((100vw - 16px) + 96px)',
  borderRadius: '20px',
  overflow: 'hidden',
  transition: 'transform 0.05s',

  '&:active': { transform: 'scale(0.96)' },
});

const HiddenCard = ({
  hiddenCard,
  hiddenCardDatas,
  setHiddenCardDatas,
  activeIndex,
  scrollDirection,
  swiperRef,
}: HiddenCardProps) => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const [point, setPoint] = useState(0);
  const service = new PostMessageService();
  const { externalBrowser } = usePostMessageHook(service);
  const feedBanner = useGetFeedBanner();
  const { openToSnackbar } = snackbarStore();
  const { id, color, isGavePoint, point: receivePoint } = hiddenCard;
  const { openNavigate } = useWindowOpenNavigate();
  const { lock, activeLock } = useLock();

  const changeHiddenCardData = (isGetPoint: boolean, point?: number) => {
    const newHiddenCardData = { ...hiddenCardDatas };
    let unShowingNum = 0;

    const newItem = (item: Feed.HiddenCardItem) => {
      if (item.isGavePoint && item.id < id) unShowingNum++;

      return {
        ...item,
        isShow: isGetPoint
          ? item.isGavePoint
            ? false
            : item.isShow
          : item.id === id
            ? false
            : item.isShow,
        isGavePoint: isGetPoint && item.id === id,
        point: !!point && item.id === id ? point : 0,
      };
    };

    for (const key of Object.keys(hiddenCardDatas)) {
      newHiddenCardData[`${key}`] = newItem(hiddenCardDatas[`${key}`]);
    }

    setHiddenCardDatas(newHiddenCardData);
    if (isGetPoint) {
      swiperRef.current?.slideTo(activeIndex - unShowingNum, 0);
    } else {
      swiperRef.current?.slideTo(
        activeIndex - unShowingNum + (scrollDirection !== 'up' ? 0 : -1),
        0,
      );
    }
  };

  const handleMoveToUrl = () => {
    if (lock) return;
    activeLock();
    if (!isGavePoint) {
      //firebase analytics 히든카드 클릭시
      logAnalyticsEvent({ eventName: 'feed_click_hiddencard' });
      setTimeout(() => {
        feedBanner.mutateAsync().then(async feedBanner => {
          let toastMsg = '';
          if (feedBanner.result.pointApplyOverYn === 'Y') {
            //firebase analytics 히든카드 클릭 후 포인트 획득 시
            logAnalyticsEvent({
              eventName: 'feed_view_hiddencardpoint',
              params: { points: feedBanner.result.point },
            });

            setPoint(feedBanner.result.point);
            toastMsg = `히든 카드 발견! ${feedBanner.result.point}P 적립되었어요`;
            changeHiddenCardData(true, feedBanner.result.point);
          } else {
            toastMsg = `오늘 적립할 수 있는 포인트를 모두 받았어요`;
            changeHiddenCardData(false);
          }

          if (!!feedBanner.result.linkUrl) {
            if (service.isWebView) {
              await externalBrowser(feedBanner.result.linkUrl);
            } else {
              openNavigate(feedBanner.result.linkUrl);
            }
            const showToast = () => {
              if (document.visibilityState === 'visible') {
                openToSnackbar(toastMsg);
                document.removeEventListener('visibilitychange', showToast);
              }
            };
            document.addEventListener('visibilitychange', showToast);
          } else {
            openToSnackbar(toastMsg);
          }
        });
      }, 50);
    }
  };

  return (
    <HiddenCardWrapper>
      <HiddenCardContainer onClick={handleMoveToUrl}>
        {isGavePoint ? (
          <LottieHiddenCard color={color} point={point || receivePoint} />
        ) : (
          <DefaultHiddenCard color={color} />
        )}
      </HiddenCardContainer>
    </HiddenCardWrapper>
  );
};

export default HiddenCard;
