import { styled } from '@mui/material';
import defaultImg from 'assets/images/card/default_feed_card.png';
import AspectRatioImage from '../../../components/image/AspectRatioImage';
import { ReactComponent as HeartIcon } from 'assets/icons/ico_heart.svg';
import { ReactComponent as HeartFilledIcon } from 'assets/icons/ico_heart_filled.svg';
import { CSSProperties, useState } from 'react';
import { SearchEventResponse } from 'Search';
import useEventQuery from '../../../queries/useEventQuery';
import { snackbarStore } from '../../../stores';

interface FeedCardProps {
  event?: SearchEventResponse | null;
}

const FeedCardWrapper = styled('div')(({ theme }) => ({
  padding: '0 8px',
  // width: '100%',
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
});
const InterestIcon = styled(HeartFilledIcon)(({ theme }) => ({
  width: '28px',
  height: '28px',
}));
const UnInterestIcon = styled(HeartIcon)(({ theme }) => ({
  width: '28px',
  height: '28px',
  path: { fill: 'white' },
}));

const FeedCard = ({ event }: FeedCardProps) => {
  const { openToSnackbar } = snackbarStore();

  const [cardImg, setCardImg] = useState(defaultImg);

  const keywords = event?.keyword_nms?.split(',').map(el => el.replace(/\[|\]/g, ''));
  const eventId = event?.event_id || 0;

  const isInterest = useEventQuery.useGetEventInterestQuery(eventId);
  const { mutateAsync: setInterest } = useEventQuery.useSetEventInterestQuery(eventId);

  const onClickInterest = async () => {
    const { interestYn } = isInterest.data!;

    if (interestYn === 'Y') {
      await setInterest(false);
    } else {
      await setInterest(true);
      openToSnackbar('관심 이벤트로 등록되었어요');
    }
  };

  return (
    <FeedCardWrapper>
      <FeedCardContainer>
        <FeedCardImg
          ratio={{ x: 360, y: 400 }}
          objectFit="cover"
          objectPosition="top"
          src={cardImg}
          onError={() => setCardImg(defaultImg)}
        />
        <BottomContainer>
          <TextContainer>
            <TextLine>{event?.apply_type_nm || '이벤트 참여 유형'}</TextLine>
            <TextLine>
              <BrandPrizeText>{keywords?.[0] || '경품'}</BrandPrizeText>
              &nbsp;·&nbsp;
              <BrandPrizeText>{keywords?.[1] || '경품'}</BrandPrizeText>
              &nbsp;·&nbsp;
              <BrandPrizeText>{keywords?.[2] || '경품'}</BrandPrizeText>
            </TextLine>
          </TextContainer>
          <InterestBtn onClick={onClickInterest}>
            {isInterest.data?.interestYn === 'Y' ? <InterestIcon /> : <UnInterestIcon />}
          </InterestBtn>
        </BottomContainer>
      </FeedCardContainer>
    </FeedCardWrapper>
  );
};

export default FeedCard;
