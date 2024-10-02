import { styled } from '@mui/material';
import BrandPrizeItem from '../../../components/lists/brandPrizeList/BrandPrizeItem';
import { HomeList, HomeListHeader } from '../../../components/lists/homeList/HomeList';
import useSearchQuery from 'queries/useSearchQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { HomeRoundedButton } from './button/HomeRoundedButton';
import { ReactComponent as FireIcon } from 'assets/icons/ico_fire.svg';
import { HomeListHeaderSkeleton } from 'components/skeletons/HomeListSkeleton';
import { HomeBrandPrizeListSkeleton } from 'components/skeletons/HomeBrandPrizeSkeleton';

const HomeEventPrizeListContainer = styled('div')({
  display: 'grid',
  gap: 20,
});
const ListContents = styled('div')({
  position: 'relative',
  top: '-2px',
  display: 'flex',
  gap: 10,
  overflow: 'scroll',
  paddingTop: 2,
  scrollbarWidth: 'none',
  webkitScrollbar: 'none',
});

const HomePopularEventPrizeList = () => {
  const { data, isLoading } = useSearchQuery.useGetPopularKeywords();
  const navigate = useCustomNavigate();

  return (
    <>
      {isLoading && (
        <HomeList>
          <HomeListHeaderSkeleton />
          <HomeBrandPrizeListSkeleton />
        </HomeList>
      )}
      {!isLoading && !!data && data.length > 0 && (
        <HomeList>
          <HomeListHeader title="요즘 인기있는 이벤트 경품" titleIcon={<FireIcon />} />
          <HomeEventPrizeListContainer>
            <ListContents>
              {data.slice(0, 7).map((item, index) => (
                <BrandPrizeItem
                  key={item.popularKeywordId}
                  title={item.keywordNm}
                  image={item.thumbnailImgUrl}
                  onClick={() => navigate(`/event/popular?keywordId=${item.keywordId}`)}
                  rank={index + 1}
                  textAlign={'left'}
                  isRank
                  width="100px"
                  categoryId={item.keywordCategoryId}
                />
              ))}
              <HomeRoundedButton iconType="arrowRight" onClick={() => navigate(`/event/popular`)}>
                더보기
              </HomeRoundedButton>
            </ListContents>
          </HomeEventPrizeListContainer>
        </HomeList>
      )}
    </>
  );
};
export default HomePopularEventPrizeList;
