import { styled } from '@mui/material';
import React from 'react';
import DefaultHiddenCard from './DefaultHiddenCard';
import { CardData, HiddenCardItem } from '../../../types/feed';
import LottieHiddenCard from './LottieHiddenCard';
import { useHiddenCardOpenMutation } from '../../../queries/useFeedQuery';
import usePostMessageHook from '../../../hooks/usePostMessage.hook';
import { PostMessageService } from '../../../services';
import { useGetFeedBanner } from '../../../queries/useBannerrQuery';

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
        // FIXME
        feedBanner.mutateAsync().then(banner => {
          if (service.isWebView) {
            externalBrowser(banner.result.linkUrl).finally(() => {
              changeHiddenCardData();
            });
          } else {
            window.open(banner.result.linkUrl);
            changeHiddenCardData();
          }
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
