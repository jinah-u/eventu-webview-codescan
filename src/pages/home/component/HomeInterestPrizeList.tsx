import { styled } from '@mui/material';
import BrandPrizeItem from '../../../components/lists/brandPrizeList/BrandPrizeItem';
import { HomeList, HomeListHeader } from 'components/lists/homeList/HomeList';
import useKeywordQuery from 'queries/useKeywordQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { HomeRoundedButton } from './button/HomeRoundedButton';
import { ReactComponent as ThumbupIcon } from 'assets/icons/ico_thumbup_heart.svg';
import { HomeBrandPrizeSkeleton } from 'components/skeletons/HomeBrandPrizeSkeleton';
import { HomeListHeaderSkeleton } from 'components/skeletons/HomeListSkeleton';
import { eventStore } from 'stores';

const S = {
  Content: styled('div')(() => ({
    display: 'flex',
    gap: 10,
    overflow: 'scroll',
    '-ms-overflow-style': 'none',
    paddingTop: 2,
    scrollbarWidth: 'none',
    '::-webkit-scrollbar': {
      display: 'none',
    },
    alignItems: 'center',
    minHeight: 126,
  })),
};

const HomeInterestPrizeList = () => {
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
      {!isLoading && data && (
        <HomeList>
          <HomeListHeader title="내가 관심있는 브랜드/경품" titleIcon={<ThumbupIcon />} />
          <S.Content>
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
            {data.length < 5 && (
              <HomeRoundedButton iconType="add" onClick={() => navigate('/event/brand-prize')}>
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
