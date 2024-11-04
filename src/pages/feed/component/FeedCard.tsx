import { styled } from '@mui/material';
import defaultImg from 'assets/images/card/default_feed_card.png';
import AspectRatioImage from '../../../components/image/AspectRatioImage';
import { ReactComponent as HeartIcon } from 'assets/icons/ico_heart.svg';
import { ReactComponent as HeartFilledIcon } from 'assets/icons/ico_heart_filled.svg';
import React, { useState } from 'react';
import { Feed, Search } from 'types';
import useEventQuery from '../../../queries/useEventQuery';
import { snackbarStore } from '../../../stores';
import heartOffLottie from 'assets/lotties/event-detail-heart-off.json';
import heartOnLottie from 'assets/lotties/event-detail-heart-on.json';
import heartOnEffectLottie from 'assets/lotties/event-detail-heart-on-effect.json';
import Lottie from 'lottie-react';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import { useThrottle } from 'hooks/useThrottle';
import { parserUtils } from 'utils';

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
  backgroundColor: theme.palette.white.main,
  display: 'flex',
  gap: 4,
  alignItems: 'center',
  padding: '0 8px',
  border: 'none',
  borderRadius: 100,
  height: 28,
  position: 'relative',
}));
const InterestLottieWrapper = styled('div')({
  width: 20,
  height: 20,
  positon: 'relative',
});
const InterestEffectLottie = styled(Lottie)({
  position: 'absolute',
  left: '-10px',
  top: '-15px',
});
const InterestLottie = styled(Lottie)({
  width: 20,
  height: 20,
});
const UnInterestLottie = styled(Lottie)({
  width: 20,
  height: 20,
  marginTop: '2px',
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
}));
const InterestCount = styled('span')(({ theme }) => ({
  ...theme.typography.body3,
  lineHeight: '18px',
}));

const FeedCard = ({ event, interestDatas, setInterestDatas }: FeedCardProps) => {
  const navigate = useCustomNavigate();
  const throttle = useThrottle();

  const { openToSnackbar } = snackbarStore();

  // const [cardImg, setCardImg] = useState(event.thumbnail_img_url);
  const [showDefaultIcon, setShowDefaultIcon] = useState<boolean>(true);

  const keywords = event?.keyword_nms?.split(',').map(el => el.replace(/\[|\]/g, ''));
  const eventId = event?.event_id || 0;
  const interestData = interestDatas[`${eventId}`];

  const { mutateAsync: setInterest } = useEventQuery.useSetEventInterestQuery(eventId);

  let clickTimeout: any = null;

  const handleCardClick = () => {
    if (clickTimeout) {
      clearTimeout(clickTimeout);
      clickTimeout = null;
      handleInterest();
    } else {
      clickTimeout = setTimeout(() => {
        goEventDetailPage();
        clickTimeout = null;
      }, 300); // 더블 클릭 간격을 300ms로 설정
    }
  };
  const onClickInterestBtn = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    handleInterest();
  };

  const handleInterest = throttle(async () => {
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
            ratio={{ x: 360, y: 400 }}
            objectFit="cover"
            objectPosition="top"
            src={event.thumbnail_img_url}
          />
        ) : (
          <FeedCardImg
            ratio={{ x: 360, y: 400 }}
            objectFit="cover"
            objectPosition="top"
            src={defaultImg}
          />
        )}
        <BottomContainer>
          <BottomLine>
            <ApplyPlatform>{event?.apply_type_nm || ''}</ApplyPlatform>
            <InterestBtn onClick={e => onClickInterestBtn(e)}>
              {showDefaultIcon ? (
                interestData.yn === 'Y' ? (
                  <InterestIcon />
                ) : (
                  <UnInterestIcon />
                )
              ) : interestData.yn === 'Y' ? (
                <InterestLottieWrapper>
                  <InterestEffectLottie animationData={heartOnEffectLottie} loop={false} />
                  <InterestLottie animationData={heartOnLottie} loop={false} />
                </InterestLottieWrapper>
              ) : (
                <UnInterestLottie animationData={heartOffLottie} loop={false} />
              )}
              <InterestCount>{parserUtils.toKiloString(interestData.count)}</InterestCount>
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
