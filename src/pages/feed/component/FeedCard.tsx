import { styled } from '@mui/material';
import defaultImg from 'assets/images/card/default_feed_card.png';
import AspectRatioImage from '../../../components/image/AspectRatioImage';
import { ReactComponent as HeartIcon } from 'assets/icons/ico_heart.svg';
import { ReactComponent as HeartFilledIcon } from 'assets/icons/ico_heart_filled.svg';
import React, { useState } from 'react';
import { SearchEventResponse } from 'Search';
import useEventQuery from '../../../queries/useEventQuery';
import { snackbarStore } from '../../../stores';
import heartOffLottie from 'assets/lotties/event-detail-heart-off.json';
import heartOnLottie from 'assets/lotties/event-detail-heart-on.json';
import heartOnEffectLottie from 'assets/lotties/event-detail-heart-on-effect.json';
import Lottie from 'lottie-react';
import EventUChip from '../../../components/chips/EventUChip';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';

interface FeedCardProps {
  event: SearchEventResponse;
  interestDatas: { [p: string]: 'Y' | 'N' };
  setInterestDatas: React.Dispatch<React.SetStateAction<{ [p: string]: 'Y' | 'N' }>>;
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
const BottomChip = styled(EventUChip)(({ theme }) => ({
  height: 'auto',
  border: 'none',
  backgroundColor: theme.palette.black60.main,
  color: theme.palette.black8.main,
  '& span': { padding: '4px 12px' },
}));
const TextLine = styled('div')(({ theme }) => ({
  ...theme.typography.subHeadingB,
  color: 'white',
  lineHeight: '32px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}));
const InterestBtn = styled('button')({
  display: 'flex',
  padding: 0,
  background: 'none',
  border: 'none',
  width: '32px',
  height: '32px',
  position: 'relative',
});
const InterestLottieWrapper = styled('div')({
  positon: 'relative',
});
const InterestEffectLottie = styled(Lottie)({
  position: 'absolute',
  top: '-15px',
});
const InterestLottie = styled(Lottie)({});
const UnInterestLottie = styled(Lottie)({
  paddingTop: '1.5px',
  'svg > g > g:first-of-type path': { fill: 'white' },
});
const InterestIcon = styled(HeartFilledIcon)(({ theme }) => ({
  paddingTop: '2px',
}));
const UnInterestIcon = styled(HeartIcon)(({ theme }) => ({
  path: { fill: 'white' },
}));

const FeedCard = ({ event, interestDatas, setInterestDatas }: FeedCardProps) => {
  const navigate = useCustomNavigate();

  const { openToSnackbar } = snackbarStore();

  // const [cardImg, setCardImg] = useState(event.thumbnail_img_url);
  const [showDefaultIcon, setShowDefaultIcon] = useState<boolean>(true);

  const keywords = event?.keyword_nms?.split(',').map(el => el.replace(/\[|\]/g, ''));
  const eventId = event?.event_id || 0;
  const isInterest = interestDatas[`${eventId}`] || 'N';

  const { mutateAsync: setInterest } = useEventQuery.useSetEventInterestQuery(eventId);

  const joinKeywords = (keywords: string[]) => {
    let str = keywords[0];
    if (keywords.length >= 2) str = str + ' · ' + keywords[1];
    if (keywords.length === 3) str = str + ' · ' + keywords[2];
    return str;
  };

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

  const handleInterest = async () => {
    if (isInterest === 'Y') {
      await setInterest(false).then(() => {
        setInterestDatas({ ...interestDatas, [`${eventId}`]: 'N' });
      });
    } else {
      await setInterest(true).then(() => {
        setInterestDatas({ ...interestDatas, [`${eventId}`]: 'Y' });
        openToSnackbar('관심 이벤트로 등록되었어요');
      });
    }
    if (showDefaultIcon) setShowDefaultIcon(false);
  };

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
            <BottomChip label={event?.apply_type_nm || ''} chiptype="filled" />
            <InterestBtn onClick={e => onClickInterestBtn(e)}>
              {showDefaultIcon ? (
                isInterest === 'Y' ? (
                  <InterestIcon />
                ) : (
                  <UnInterestIcon />
                )
              ) : isInterest === 'Y' ? (
                <InterestLottieWrapper>
                  <InterestEffectLottie animationData={heartOnEffectLottie} loop={false} />
                  <InterestLottie animationData={heartOnLottie} loop={false} />
                </InterestLottieWrapper>
              ) : (
                <UnInterestLottie animationData={heartOffLottie} loop={false} />
              )}
            </InterestBtn>
          </BottomLine>
          <BottomLine>
            <TextLine>{keywords && joinKeywords(keywords)}</TextLine>
          </BottomLine>
        </BottomContainer>
      </FeedCardContainer>
    </FeedCardWrapper>
  );
};

export default FeedCard;
