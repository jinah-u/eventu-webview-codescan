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
import { usePostMessage } from '../../../hooks';
import { PostMessageService } from '../../../services';

const HomeEventPrizeListContainer = styled('div')({
  display: 'grid',
  gap: 20,
});
const ListContents = styled('div')({
  position: 'relative',
  display: 'flex',
  top: '-2px',
  gap: 10,
  padding: '2px 20px 0 20px',
  overflow: 'scroll',
  msOverflowStyle: 'none',
  scrollbarWidth: 'none',
  '::-webkit-scrollbar': {
    display: 'none',
  },
});

const HomePopularEventPrizeList = () => {
  const navigate = useCustomNavigate();
  const { keywordCategories } = eventStore();
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const todayNineAm = dayjs().set('hour', 9).set('minute', 0).set('second', 0);
  const isBefore = dayjs().isBefore(todayNineAm);

  const { data, isLoading } = useSearchQuery.useGetPopularKeywords(
    dateTimeUtils.dashedYYYYMMDD(todayNineAm.add(isBefore ? -1 : 0, 'day')),
  );

  useEffect(() => {
    const restTime = todayNineAm.add(isBefore ? 0 : 1, 'day').unix() * 1000 - Date.now();

    const reloadTimer = setTimeout(() => window.location.reload(), restTime);

    return () => clearTimeout(reloadTimer);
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
                    onClick={() => {
                      logAnalyticsEvent({
                        eventName: 'click_hot_reward',
                        params: { reward_name: item.keywordNm },
                      });
                      navigate(`/event/popular?keywordId=${item.keywordId}`);
                    }}
                    rank={index + 1}
                    textAlign={'left'}
                    isRank
                    width="100px"
                  />
                ))}
              <HomeRoundedButton
                iconType="arrowRight"
                onClick={() => {
                  logAnalyticsEvent({ eventName: 'click_hot_reward_more' });
                  navigate(`/event/popular/total`);
                }}>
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
