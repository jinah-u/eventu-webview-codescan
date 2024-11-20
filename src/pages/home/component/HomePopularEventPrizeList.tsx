import { styled } from '@mui/material';
import BrandPrizeItem from '../../../components/lists/brandPrizeList/BrandPrizeItem';
import { HomeList, HomeListHeader } from '../../../components/lists/homeList/HomeList';
import useSearchQuery from 'queries/useSearchQuery';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { HomeRoundedButton } from './button/HomeRoundedButton';
import { ReactComponent as FireIcon } from 'assets/icons/ico_fire.svg';
import { HomeListHeaderSkeleton } from 'components/skeletons/HomeListSkeleton';
import { HomeBrandPrizeListSkeleton } from 'components/skeletons/HomeBrandPrizeSkeleton';
import dayjs from 'dayjs';
import dateTimeUtils from '../../../utils/dateTimeUtils';
import { eventStore } from 'stores';
import { useEffect } from 'react';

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
  '-ms-overflow-style': 'none',
  paddingLeft: 20,
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': {
    display: 'none',
  },
});

const HomePopularEventPrizeList = () => {
  const navigate = useCustomNavigate();
  const { keywordCategories } = eventStore();

  const todayNineAm = dayjs().set('hour', 9).set('minute', 0).set('second', 0);
  const isBefore = dayjs().isBefore(todayNineAm);

  const { data, isLoading } = useSearchQuery.useGetPopularKeywords(
    dateTimeUtils.dashedYYYYMMDD(todayNineAm.add(isBefore ? -1 : 0, 'day')),
  );

  useEffect(() => {
    const reloadAtNineAM = setInterval(() => {
      const now = new Date();
      if (now.getHours() === 9 && now.getMinutes() === 0) {
        window.location.reload();
      }
    }, 10000);

    return () => clearInterval(reloadAtNineAM);
  }, []);

  return (
    <>
      {isLoading && (
        <HomeList>
          <HomeListHeaderSkeleton />
          <HomeBrandPrizeListSkeleton />
        </HomeList>
      )}
      {!isLoading && !!data && data.length > 0 && (
        <HomeList style={{ padding: '32px 0' }}>
          <HomeListHeader
            title="요즘 인기있는 이벤트 경품"
            titleIcon={<FireIcon />}
            style={{ padding: '0 20px' }}
          />
          <HomeEventPrizeListContainer>
            <ListContents>
              {data
                .filter(item => !!item.keywordNm)
                .slice(0, 7)
                .map((item, index) => (
                  <BrandPrizeItem
                    key={item.popularKeywordId}
                    title={item.keywordNm || ''}
                    image={
                      item.thumbnailImgUrl ||
                      keywordCategories.find(
                        ({ keywordCategoryId }) => keywordCategoryId === item.keywordCategoryId,
                      )?.categoryImageUrl
                    }
                    onClick={() => navigate(`/event/popular?keywordId=${item.keywordId}`)}
                    rank={index + 1}
                    textAlign={'left'}
                    isRank
                    width="100px"
                  />
                ))}
              <HomeRoundedButton
                iconType="arrowRight"
                onClick={() => navigate(`/event/popular/total`)}>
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
