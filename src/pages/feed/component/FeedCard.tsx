import { styled } from '@mui/material';
import defaultImg from 'assets/images/card/default_feed_card.png';
import AspectRatioImage from '../../../components/image/AspectRatioImage';
import { ReactComponent as HeartIcon } from 'assets/icons/ico_heart.svg';
import { ReactComponent as HeartFilledIcon } from 'assets/icons/ico_heart_filled.svg';
import React, { useState } from 'react';
import { Feed, Search } from 'types';
import useEventQuery from '../../../queries/useEventQuery';
import { snackbarStore } from '../../../stores';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import { useThrottle } from 'hooks/useThrottle';
import { parserUtils } from 'utils';
import useTouchDrag from '../../../hooks/useTouchDrag.hook';
import HeartLottieWhite from '../../../assets/lotties/HeartLottieWhite';

interface FeedCardProps {
  event: Search.SearchEventResponse;
  interestDatas: { [p: string]: Feed.InterestData };
  setInterestDatas: React.Dispatch<React.SetStateAction<{ [p: string]: Feed.InterestData }>>;
}

const FeedCardWrapper = styled('div')(({ theme }) => ({
  padding: '0 8px',
}));
const FeedCardContainer = styled('div')(({ theme }) => ({
  borderRadius: '20px',
  backgroundColor: theme.palette.black80.main,
  overflow: 'hidden',
}));
const FeedCardImg = styled(AspectRatioImage)({});
const BottomContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  padding: '16px',
  gap: '4px',
}));
const BottomLine = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});
const ApplyPlatform = styled('span')(({ theme }) => ({
  ...theme.typography.body3,
  color: theme.palette.black8.main,
}));
const TextLine = styled('div')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: 'white',
  lineHeight: '32px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}));
const InterestBtn = styled('button')(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.15)',
  display: 'flex',
  gap: 4,
  alignItems: 'center',
  padding: '0 8px',
  border: 'none',
  borderRadius: 100,
  height: 28,
  color: '#fff',
}));
const InterestLottieWrapper = styled('div')({
  width: 20,
  height: 20,
});
const InterestIcon = styled(HeartFilledIcon)(({ theme }) => ({
  width: 20,
  height: 20,
  marginTop: '2px',
}));
const UnInterestIcon = styled(HeartIcon)(({ theme }) => ({
  width: 20,
  height: 20,
  marginTop: '2px',
  filter: 'brightness(0) invert(1)',
}));
const InterestCount = styled('span')(({ theme }) => ({
  ...theme.typography.body3,
  lineHeight: '18px',
}));

const FeedCard = ({ event, interestDatas, setInterestDatas }: FeedCardProps) => {
  const navigate = useCustomNavigate();
  const throttle = useThrottle();

  const { openToSnackbar } = snackbarStore();
  const { isDragging } = useTouchDrag();

  const [showDefaultIcon, setShowDefaultIcon] = useState<boolean>(true);
  const [clickTimeout, setClickTimeout] = useState(null);

  const keywords = event?.keyword_nms?.slice(1, -1).split('],[');
  const eventId = event?.event_id || 0;
  const interestData = interestDatas[`${eventId}`];

  const { mutateAsync: setInterest } = useEventQuery.useSetEventInterestQuery(eventId);

  const handleCardClick = () => {
    if (isDragging) return;

    if (clickTimeout) {
      clearTimeout(clickTimeout);
      setClickTimeout(null);
      handleInterest();
    } else {
      const timeout = setTimeout(() => {
        goEventDetailPage();
        setClickTimeout(null);
      }, 250);
      setClickTimeout(timeout);
    }
  };

  const onClickInterestBtn = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    handleInterest();
  };

  const handleInterest = throttle(async () => {
    if (!interestData) return;

    if (interestData.yn === 'Y') {
      await setInterest(false).then(() => {
        setInterestDatas({
          ...interestDatas,
          [`${eventId}`]: { yn: 'N', count: interestData.count - 1 },
        });
      });
    } else {
      await setInterest(true).then(() => {
        setInterestDatas({
          ...interestDatas,
          [`${eventId}`]: { yn: 'Y', count: interestData.count + 1 },
        });
        openToSnackbar('관심 이벤트로 등록되었어요');
      });
    }
    if (showDefaultIcon) setShowDefaultIcon(false);
  }, 500);

  const goEventDetailPage = () => {
    const newViewEventIds = localStorage.getItem('new-view-events');
    const newViewEventIdsArray = !!newViewEventIds ? JSON.parse(newViewEventIds) : [];
    localStorage.setItem('new-view-events', JSON.stringify([...newViewEventIdsArray, eventId]));

    navigate(`/event/${eventId}`);
  };

  return (
    <FeedCardWrapper onClick={() => handleCardClick()}>
      <FeedCardContainer>
        {!!event?.thumbnail_img_url ? (
          <FeedCardImg
            ratio={{ x: 360, y: 360 }}
            objectFit="cover"
            objectPosition="top"
            src={event.thumbnail_img_url}
          />
        ) : (
          <FeedCardImg
            ratio={{ x: 360, y: 360 }}
            objectFit="cover"
            objectPosition="top"
            src={defaultImg}
          />
        )}
        <BottomContainer>
          <BottomLine>
            <ApplyPlatform>{event?.apply_type_nm || ''}</ApplyPlatform>
            <InterestBtn onClick={e => onClickInterestBtn(e)}>
              {showDefaultIcon && (
                <>
                  {interestData?.yn === 'Y' && <InterestIcon />}
                  {interestData?.yn === 'N' && <UnInterestIcon />}
                </>
              )}
              {!showDefaultIcon && (
                <InterestLottieWrapper>
                  {interestData?.yn === 'Y' && <HeartLottieWhite filled />}
                  {interestData?.yn === 'N' && <HeartLottieWhite />}
                </InterestLottieWrapper>
              )}
              <InterestCount>{parserUtils.toKiloString(interestData?.count)}</InterestCount>
            </InterestBtn>
          </BottomLine>
          <BottomLine>
            <TextLine>{keywords && keywords.slice(0, 2).join(' · ')}</TextLine>
          </BottomLine>
        </BottomContainer>
      </FeedCardContainer>
    </FeedCardWrapper>
  );
};

export default FeedCard;
