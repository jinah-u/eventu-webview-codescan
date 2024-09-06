import { styled } from '@mui/material';
import React from 'react';
import DefaultHiddenCard from './DefaultHiddenCard';
import { CardData, HiddenCardItem } from '../../../types/feed';
import LottieHiddenCard from './LottieHiddenCard';
import { useHiddenCardOpenMutation } from '../../../queries/useFeedQuery';
import usePostMessageHook from '../../../hooks/usePostMessage.hook';
import { PostMessageService } from '../../../services';
import { useGetFeedBanner } from '../../../queries/useBannerrQuery';
import { snackbarStore } from '../../../stores';

interface HiddenCardProps {
  hiddenCard: HiddenCardItem;
  hiddenCardDatas: { [p: string]: HiddenCardItem };
  setHiddenCardDatas: React.Dispatch<React.SetStateAction<{ [p: string]: HiddenCardItem }>>;
  viewingCards: CardData[];
  activeIndex: number;
  swiperRef: React.MutableRefObject<any>;
}

const HiddenCardWrapper = styled('div')({
  padding: '0 8px',
});
const HiddenCardContainer = styled('div')({
  display: 'flex',
  alignItems: 'center',
  height: 'calc((100vw - 16px) * 10 / 9 + 105px)',
  borderRadius: '20px',
  overflow: 'hidden',
  transition: 'transform 0.05s',

  '&:active': { transform: 'scale(0.96)' },
});

const HiddenCard = ({
  hiddenCard,
  hiddenCardDatas,
  setHiddenCardDatas,
  viewingCards,
  activeIndex,
  swiperRef,
}: HiddenCardProps) => {
  const service = new PostMessageService();
  const { externalBrowser } = usePostMessageHook(service);
  const { mutateAsync: findHiddenCard } = useHiddenCardOpenMutation();
  const feedBanner = useGetFeedBanner();
  const { openToSnackbar } = snackbarStore();
  const { id, url, color, isGavePoint, isShow } = hiddenCard;

  const changeHiddenCardData = () => {
    const newHiddenCardData = { ...hiddenCardDatas };

    const unShowingNum = viewingCards.filter(
      (el, idx) =>
        el.dataType === 1 && hiddenCardDatas[`${el.dataInfo}`].isGavePoint && idx < activeIndex,
    ).length;

    const newItem = (item: HiddenCardItem) => {
      return {
        ...item,
        isShow: item.isGavePoint ? false : item.isShow,
        isGavePoint: item.id === id,
      };
    };

    for (const key of Object.keys(hiddenCardDatas)) {
      newHiddenCardData[`${key}`] = newItem(hiddenCardDatas[`${key}`]);
    }

    setHiddenCardDatas(newHiddenCardData);
    swiperRef.current?.slideTo(activeIndex - unShowingNum, 0);
    findHiddenCard(id).then(() => {
      console.log('request hidden card point');
    });
  };

  const handleMoveToUrl = () => {
    !isGavePoint &&
      setTimeout(() => {
        feedBanner.mutateAsync().then(async feedBanner => {
          let toastMsg = '';
          if (feedBanner.result.pointApplyOverYn === 'Y') {
            toastMsg = `히든 카드 발견! ${feedBanner.result.point}P 적립되었어요`;
            changeHiddenCardData();
          } else {
            toastMsg = `오늘 적립할 수 있는 포인트를 모두 받았어요`;
          }

          if (service.isWebView) {
            await externalBrowser(feedBanner.result.linkUrl);
          } else {
            window.open(feedBanner.result.linkUrl);
          }

          const showToast = () => {
            if (document.visibilityState === 'visible') {
              openToSnackbar(toastMsg);
              document.removeEventListener('visibilitychange', showToast);
            }
          };

          document.addEventListener('visibilitychange', showToast);
        });
      }, 50);
  };

  return (
    <HiddenCardWrapper>
      <HiddenCardContainer onClick={handleMoveToUrl}>
        {isGavePoint ? <LottieHiddenCard color={color} /> : <DefaultHiddenCard color={color} />}
      </HiddenCardContainer>
    </HiddenCardWrapper>
  );
};

export default HiddenCard;
