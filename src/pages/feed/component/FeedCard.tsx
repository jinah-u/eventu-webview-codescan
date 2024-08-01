import { styled } from '@mui/material';
import defaultImg from 'assets/images/card/default_feed_card.png';
import AspectRatioImage from '../../../components/image/AspectRatioImage';
import { ReactComponent as HeartIcon } from 'assets/icons/ico_heart.svg';
import { ReactComponent as HeartFilledIcon } from 'assets/icons/ico_heart_filled.svg';
import React, { useEffect, useState } from 'react';
import { SearchEventResponse } from 'Search';
import useEventQuery from '../../../queries/useEventQuery';
import { snackbarStore } from '../../../stores';
import heartOffLottie from 'assets/lotties/event-detail-heart-off.json';
import heartOnLottie from 'assets/lotties/event-detail-heart-on.json';
import heartOnEffectLottie from 'assets/lotties/event-detail-heart-on-effect.json';
import Lottie from 'lottie-react';
import { useRoute } from '../../../hooks';

interface FeedCardProps {
  event: SearchEventResponse;
  onClick: () => void;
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
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '16px',
}));
const TextContainer = styled('div')(({ theme }) => ({
  ...theme.typography.body2B,
  color: 'white',
  lineHeight: '24px',
}));
const TextLine = styled('div')(({ theme }) => ({
  display: 'flex',
}));
const BrandPrizeText = styled('div')(({ theme }) => ({}));
const InterestBtn = styled('button')({
  display: 'flex',
  padding: 0,
  background: 'none',
  border: 'none',
  width: '32px',
  height: '35px',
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
const InterestIcon = styled(HeartFilledIcon)(({ theme }) => ({}));
const UnInterestIcon = styled(HeartIcon)(({ theme }) => ({
  path: { fill: 'white' },
}));

const FeedCard = ({ event, onClick }: FeedCardProps) => {
  const { openToSnackbar } = snackbarStore();

  // const [cardImg, setCardImg] = useState(event.thumbnail_img_url);
  const [showDefaultIcon, setShowDefaultIcon] = useState<boolean>(true);

  const keywords = event.keyword_nms?.split(',').map(el => el.replace(/\[|\]/g, ''));
  const eventId = event.event_id || 0;

  const isInterest = useEventQuery.useGetEventInterestQuery(eventId);
  const { mutateAsync: setInterest } = useEventQuery.useSetEventInterestQuery(eventId);

  const onClickInterest = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (showDefaultIcon) setShowDefaultIcon(false);

    const { interestYn } = isInterest.data!;
    if (interestYn === 'Y') {
      await setInterest(false);
    } else {
      await setInterest(true);
      openToSnackbar('관심 이벤트로 등록되었어요');
    }
  };

  return (
    <FeedCardWrapper onClick={onClick}>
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
          <TextContainer>
            <TextLine>{event.apply_type_nm || '이벤트 참여 유형'}</TextLine>
            <TextLine>
              <BrandPrizeText>{keywords?.[0] || '경품'}</BrandPrizeText>
              &nbsp;·&nbsp;
              <BrandPrizeText>{keywords?.[1] || '경품'}</BrandPrizeText>
              &nbsp;·&nbsp;
              <BrandPrizeText>{keywords?.[2] || '경품'}</BrandPrizeText>
            </TextLine>
          </TextContainer>
          <InterestBtn onClick={e => onClickInterest(e)}>
            {showDefaultIcon ? (
              isInterest.data?.interestYn === 'Y' ? (
                <InterestIcon />
              ) : (
                <UnInterestIcon />
              )
            ) : isInterest.data?.interestYn === 'Y' ? (
              <InterestLottieWrapper>
                <InterestEffectLottie animationData={heartOnEffectLottie} loop={false} />
                <InterestLottie animationData={heartOnLottie} loop={false} />
              </InterestLottieWrapper>
            ) : (
              <UnInterestLottie animationData={heartOffLottie} loop={false} />
            )}
          </InterestBtn>
        </BottomContainer>
      </FeedCardContainer>
    </FeedCardWrapper>
  );
};

export default FeedCard;
