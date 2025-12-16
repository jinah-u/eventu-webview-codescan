import { PLACEMENT_CD } from 'constants/ad';
import { USE_MOCK_DATA } from 'constants/mock';
import { styled } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Feed, Message } from 'types';
import { PostMessageService } from 'services';
import { useGetFeedBanner } from 'queries/useBannerrQuery';
import { snackbarStore } from 'stores';
import usePostMessage from 'hooks/usePostMessage.hook';
import useLock from 'hooks/useLock.hook';
import usePointQuery from 'queries/usePointQuery';
import { useRewardHiddenCard } from 'queries/useFeedQuery';
import { useGetAd } from 'queries/useAdQuery';
import FlipCard from './flipCard/FlipCard';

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
  // overflow: 'hidden',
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
  const { logAnalyticsEvent, showRewardVideo } = usePostMessage(msgService);
  const appInfo = window.AppInfo;

  const feedBanner = useGetFeedBanner();
  const { openToSnackbar } = snackbarStore();
  const { id, isGavePoint, point: receivedPoint } = hiddenCard;
  const { lock, activeLock } = useLock();
  const { useValidateCanReceivePoint, useMaxRewardPointSelector } = usePointQuery();
  const { mutateAsync: validateCanReceivePoint } = useValidateCanReceivePoint();
  const { mutateAsync: rewardHiddenCard } = useRewardHiddenCard();
  const ad = useGetAd(PLACEMENT_CD.P_201101);
  const [videoProcessing, setVideoProcessing] = useState(false);

  const changeHiddenCardData = (isGetPoint: boolean, point?: number) => {
    const newHiddenCardData = { ...hiddenCardDatas };
    // let unShowingNum = 0; // 이전 카드를 숨기는 로직 제거로 인해 주석 처리
    const newItem = (item: Feed.HiddenCardItem) => {
      // if (item.isGavePoint && item.id < id) unShowingNum++; // 이전 카드를 숨기는 로직 제거
      return {
        ...item,
        isShow: isGetPoint
          ? item.isShow // 이전 카드를 숨기지 않음 (animation fix)
          : item.id === id
            ? false
            : item.isShow,
        isGavePoint: item.id === id ? isGetPoint : item.isGavePoint, // 현재 카드만 포인트 지급 상태로 변경
        point: !!point && item.id === id ? point : item.point,
      };
    };

    for (const key of Object.keys(hiddenCardDatas)) {
      newHiddenCardData[`${key}`] = newItem(hiddenCardDatas[`${key}`]);
    }

    setHiddenCardDatas(newHiddenCardData);
    if (isGetPoint) {
      // 리스트 변화가 없으므로 slideTo 불필요 (현재 위치 유지)
      // swiperRef.current?.slideTo(activeIndex - unShowingNum, 0);
    } else {
      // 실패 시 현재 카드가 숨겨지므로 인덱스 조정 필요 (unShowingNum은 0으로 가정)
      swiperRef.current?.slideTo(activeIndex + (scrollDirection !== 'up' ? 0 : -1), 0);
    }
  };

  const handleClickCard = async () => {
    if (isGavePoint) return;
    if (lock) return;

    // --- MOCK DATA ---
    if (USE_MOCK_DATA) {
      const mockPoint = Math.floor(Math.random() * (200 - 50 + 1)) + 50; // 20 ~ 200 point

      changeHiddenCardData(true, mockPoint);
      openToSnackbar(`(Mock) 히든 카드 발견! ${mockPoint}P 적립되었어요`);
      return;
    }
    // -----------------

    const adData = ad?.data?.result;
    if (!adData) return;

    activeLock();
    logAnalyticsEvent({ eventName: 'click_feed_reward' });

    const HIDDENCARD_POINT_TYPE_CODE = 4;
    const canReceive = await validateCanReceivePoint(HIDDENCARD_POINT_TYPE_CODE)
      .then(result => result.code === '000000')
      .catch(() => false);

    if (canReceive) {
      const placementId =
        appInfo?.os === 'ios'
          ? adData.placement.adpopcornIosPlacementId
          : adData.placement.adpopcornAosPlacementId;
      showRewardVideo(`${id}`, placementId);
      setVideoProcessing(true);
    } else {
      openToSnackbar('오늘 적립할 수 있는 포인트를 모두 받았어요');
      changeHiddenCardData(false);
    }
  };

  useEffect(() => {
    const onRewardVideoClosed = (ev: CustomEvent<Message.RewardVideoCloseEvent>) => {
      console.log(`onRewardVideoClosed`, ev);
      if (ev.detail.id !== id.toString()) return;

      const isPlaybackSucceed = ev.detail && ev.detail.status === 'completed';
      if (isPlaybackSucceed) {
        // 동영상 재생 성공 시
        rewardHiddenCard()
          .then(response => {
            if (response.code !== '000000') {
              throw new Error(response.messages.join(','));
            }

            const receivedPoint = response.result.receivedPoint;
            logAnalyticsEvent({
              eventName: 'feed_view_hiddencardpoint',
              params: { points: receivedPoint },
            });

            changeHiddenCardData(true, receivedPoint);
            openToSnackbar(`히든 카드 발견! ${receivedPoint.toLocaleString()}P 적립되었어요`);
          })
          .catch(err => {
            console.error(err);
          })
          .finally(() => {
            setVideoProcessing(false);
          });
      } else {
        // 동영상 재생 실패 시
        changeHiddenCardData(false);
        openToSnackbar(`잠시 후 다시 시도해주세요`);
      }
    };
    window.eventTarget.addEventListener(`reward-video-closed`, onRewardVideoClosed);
    return () => {
      window.eventTarget.removeEventListener(`reward-video-closed`, onRewardVideoClosed);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [changeHiddenCardData, feedBanner, id]);

  // 비디오 리워드 지급 전에는 뒤로가기 방지
  useEffect(() => {
    const onWannaGoBack = () => {
      videoProcessing && msgService.postMessage({ type: 'dont-go-back', payload: null });
    };

    window.addEventListener('wanna-go-back', onWannaGoBack);
    return () => window.removeEventListener('wanna-go-back', onWannaGoBack);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videoProcessing]);

  const maxPoint = useMaxRewardPointSelector(4);

  return (
    <HiddenCardWrapper>
      <HiddenCardContainer onClick={handleClickCard}>
        <FlipCard isGavePoint={isGavePoint} point={receivedPoint} maxPoint={maxPoint} />
      </HiddenCardContainer>
    </HiddenCardWrapper>
  );
};

export default HiddenCard;
