import { styled } from '@mui/material';
import BrandPrizeItem from '../../../components/lists/brandPrizeList/BrandPrizeItem';
import { HomeList, HomeListHeader } from 'components/lists/homeList/HomeList';
import useKeywordQuery from 'queries/useKeywordQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { HomeRoundedButton } from './button/HomeRoundedButton';
import { ReactComponent as EyesIcon } from 'assets/icons/ico_eyes.svg';
import emptyGiftbox from 'assets/images/empty/empty_giftbox.png';
import { HomeBrandPrizeSkeleton } from 'components/skeletons/HomeBrandPrizeSkeleton';
import { HomeListHeaderSkeleton } from 'components/skeletons/HomeListSkeleton';
import { eventStore } from 'stores';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

const S = {
  Content: styled('div')(() => ({
    position: 'relative',
    display: 'flex',
    top: '-2px',
    gap: 10,
    overflow: 'scroll',
    msOverflowStyle: 'none',
    scrollbarWidth: 'none',
    '::-webkit-scrollbar': {
      display: 'none',
    },
    alignItems: 'center',
    minHeight: 126,
    padding: '2px 20px 0 20px',
  })),

  EmptyLayer: styled('div')(() => ({
    width: '100%',
    display: 'flex',
    flexFlow: 'row norwap',
    gap: '10px',
  })),
  EmptyGiftbox: styled('div')(() => ({
    width: '100px',
    height: '100px',
    background: `url(${emptyGiftbox})no-repeat`,
    backgroundSize: 'cover',
    borderRadius: '20px',
    overflow: 'hidden',
  })),
};

const HomeInterestPrizeList = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const { keywordCategories } = eventStore();

  const navigate = useCustomNavigate();
  const { data, isLoading } = useKeywordQuery.useGetInterestKeywordsQuery(true);

  return (
    <>
      {isLoading && (
        <HomeList>
          <HomeListHeaderSkeleton />
          <HomeBrandPrizeSkeleton />
        </HomeList>
      )}
      {!isLoading && data && data.length > 0 && (
        <HomeList style={{ padding: '32px 0' }}>
          <HomeListHeader
            title="내가 관심있는 브랜드/경품"
            titleIcon={<EyesIcon />}
            style={{ padding: '0 20px' }}
          />
          <S.Content>
            {/*{data.length === 0 && (
              <S.EmptyLayer>
                <S.EmptyGiftbox />
                <S.EmptyGiftbox />
                <HomeRoundedButton iconType="add" onClick={() => navigate('/event/brand-prize')}>
                  관심경품 등록
                </HomeRoundedButton>
              </S.EmptyLayer>
            )}*/}
            {data.map(({ keywordNm, thumbnailImageUrl, keywordId, keywordCategoryId }) => (
              <BrandPrizeItem
                key={keywordId}
                title={keywordNm}
                image={
                  thumbnailImageUrl ||
                  keywordCategories.find(el => el.keywordCategoryId === keywordCategoryId)
                    .categoryImageUrl
                }
                width="100px"
                onClick={() => navigate(`/event/brand-prize/${keywordId}`)}
              />
            ))}
            {data.length > 0 && data.length < 5 && (
              <HomeRoundedButton
                iconType="add"
                onClick={() => {
                  //firebase analytics 홈-관심 브랜드/경품에서 [관심경품 등록] 버튼 클릭시
                  logAnalyticsEvent({ eventName: 'interestGift_click_register_homebtn' });
                  navigate('/event/brand-prize');
                }}>
                관심경품 등록
              </HomeRoundedButton>
            )}
          </S.Content>
        </HomeList>
      )}
    </>
  );
};

export default HomeInterestPrizeList;
