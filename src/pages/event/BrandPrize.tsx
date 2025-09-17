import { useEffect, useRef, useState } from 'react';
import { SearchService } from 'services/searchService';
import { Search } from 'types';
import { useInfiniteQuery } from '@tanstack/react-query';
import ListTabs from 'components/lists/ListTabs';
import { InfiniteScroll } from 'components';
import { styled } from '@mui/material';
import BrandPrizeItem from 'components/lists/brandPrizeList/BrandPrizeItem';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { eventStore } from 'stores';
import { useCheckSession } from 'queries/useMemberQuery';
import BrandPrizeSkeleton from 'components/skeletons/BrandPrizeSkeleton';
import { EventUTypography } from 'components';
import { parserUtils } from '../../utils';
import AdBanner from 'components/ads/banner';
import { PostMessageService } from '../../services';
import { usePostMessage } from '../../hooks';

const BrandPrizeContainer = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
}));
const TitleWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  marginTop: '12px',
  padding: '0 20px 0',
  height: '55px',
});
const Black70Text = styled('span')(({ theme }) => ({
  color: theme.palette.black70.main,
  fontWeight: 700,
}));
const Black80Text = styled('span')(({ theme }) => ({
  color: theme.palette.black80.main,
  lineHeight: '32px',
}));
const BrandPrizeListWrapper = styled(InfiniteScroll)({
  padding: '20px 20px 30px',
  minHeight: `calc(100vh - 174px)`,
});
const BrandPrizeItemsWrapper = styled('div')({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  justifyContent: 'space-between',
  gap: 10,
  marginBottom: '10px',
});

const BrandPrize = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const { data: session } = useCheckSession(true);

  const [searchParams] = useSearchParams();
  const navigate = useCustomNavigate();
  const webNavigate = useNavigate();

  const { keywordCategories } = eventStore();

  const categoryId = Number(searchParams.get('categoryId')) || 0;
  const categoryNm = !!categoryId
    ? keywordCategories.find(el => el.keywordCategoryId === categoryId)?.keywordCategoryNm
    : '전체';

  const [tabInfo, setTabInfo] = useState<Search.TabInfoItem[]>([{ text: '전체', value: 0 }]);
  const [timestamp] = useState<number>(Date.now());
  const [nickname, setNickname] = useState('');

  const searchService = new SearchService();

  const listRef = useRef<HTMLDivElement>(null);

  // 닉네임 기록
  useEffect(() => {
    const newNickname = session?.result?.nickname;
    if (!!newNickname && newNickname !== nickname) setNickname(newNickname);
  }, [session?.result?.nickname]);

  // 스크롤 초기화
  useEffect(() => {
    if (listRef.current) listRef.current.scrollIntoView();
  }, [categoryId, listRef]);

  // 탭바 제어
  useEffect(() => {
    const sortedCategories = keywordCategories.sort((a, b) => b.displayOrder - a.displayOrder);
    const newTabInfoData = sortedCategories.map(el => {
      return { text: el.keywordCategoryNm, value: el.keywordCategoryId };
    });
    !!newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [keywordCategories]);

  const searchBrandPrizes = async (pageParam: number) => {
    const searchOptions: Search.SearchOptions = {
      index: 'keyword',
      queryType: 'brandPrize',
      resultColumn: ['keyword_id', 'keyword_nm', 'thumbnail_img_url', 'category_id'],
      timestamp: timestamp,
      categoryId: categoryId,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 30 + (pageParam - 2) * 9,
      size: pageParam === 1 ? 30 : 9,
    });
  };

  const brandPrizes = useInfiniteQuery({
    queryKey: ['brandPrizes', categoryId, timestamp],
    queryFn: async ({ pageParam }) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      return searchBrandPrizes(pageParam);
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      const totalPageLength = totalCnt <= 30 ? 1 : Math.ceil(totalCnt / 9);
      if (totalPageLength > pages.length) {
        return pages.length + 1;
      } else {
        return undefined;
      }
    },
    staleTime: 1000 * 60 * 10,
  });

  const { isLoading } = brandPrizes;

  const handleClickTab = (categoryId: number) => {
    webNavigate(`/event/brand-prize?categoryId=${categoryId}`);
  };

  const handleClickBrandPrizeItem = (keywordId: number) => {
    navigate(`/event/brand-prize/${keywordId}`);
  };

  return (
    <BrandPrizeContainer ref={listRef}>
      <AdBanner placementCd="201008" sspVariant="banner" />
      <ListTabs activeTab={categoryId} tabInfo={tabInfo} onClick={handleClickTab} />
      {!!nickname && (
        <TitleWrapper>
          <EventUTypography typographyKey="body3M" colorKey="black50">
            <Black70Text>{nickname}</Black70Text> 님이 받을 수 있는
            <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
              <Black80Text>{categoryNm} 이벤트 경품</Black80Text>{' '}
              {parserUtils.toLimitedString(brandPrizes.data?.pages[0].total.value || 0, 9999)}건
            </EventUTypography>
          </EventUTypography>
        </TitleWrapper>
      )}
      {isLoading ? (
        <div style={{ marginTop: '20px' }}>
          <BrandPrizeSkeleton />
        </div>
      ) : (
        <BrandPrizeListWrapper useInfiniteQueryResult={brandPrizes}>
          {brandPrizes.data?.pages.map((group: any, index: number) => (
            <BrandPrizeItemsWrapper key={index}>
              {group.hits.map((el: any) => {
                const brandPrizeData = el._source;
                return (
                  <BrandPrizeItem
                    key={brandPrizeData.keyword_id}
                    title={brandPrizeData.keyword_nm}
                    image={
                      brandPrizeData.thumbnail_img_url ||
                      keywordCategories.find(
                        ({ keywordCategoryId }) => keywordCategoryId === brandPrizeData.category_id,
                      )?.categoryImageUrl
                    }
                    onClick={() => {
                      logAnalyticsEvent({
                        eventName: 'click_reward',
                        params: { reward_name: brandPrizeData.keyword_nm },
                      });
                      handleClickBrandPrizeItem(brandPrizeData.keyword_id);
                    }}
                  />
                );
              })}
            </BrandPrizeItemsWrapper>
          ))}
        </BrandPrizeListWrapper>
      )}
    </BrandPrizeContainer>
  );
};

export default BrandPrize;
