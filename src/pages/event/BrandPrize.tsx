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
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import BrandPrizeTopBanner from 'components/banners/BrandPrizeTopBanner';
import EventUTypography from '../../components/typography/EventUTypography';
import useSearchQuery from '../../queries/useSearchQuery';

const BrandPrizeContainer = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
}));
const TitleWrapper = styled('div')({
  display: 'flex',
  alignItems: 'center',
  marginTop: '8px',
  padding: '0 20px 0',
  height: '55px',
  lineHeight: '32px',
});
const BlackText = styled('span')(({ theme }) => ({
  color: theme.palette.black100.main,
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
  const [totalEventCnt, setTotalEventCnt] = useState(0);

  const searchService = new SearchService();
  const { mutateAsync } = useSearchQuery.useGetSearchResultQuery();

  const listRef = useRef<HTMLDivElement>(null);

  //firebase analytics 경품별 이벤트 페이지 조회 시
  useEffect(() => {
    logAnalyticsEvent({ eventName: 'eventBygift_view' });
  }, []);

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

  // 총 이벤트 수
  useEffect(() => {
    mutateAsync({
      index: 'keyword',
      queryType: 'brandPrize',
      resultColumn: ['keyword_id', 'keyword_nm', 'event_cnt'],
      timestamp: timestamp,
      categoryId: categoryId,
    }).then(response => {
      if (response && response.code === '000000') {
        const total = response.result.hits.hits
          .map((el: any) => el._source.event_cnt)
          .reduce((acc: number, cur: number) => acc + cur, 0);
        setTotalEventCnt(total);
      }
    });
  }, [timestamp, categoryId]);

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
      <BrandPrizeTopBanner />
      <ListTabs activeTab={categoryId} tabInfo={tabInfo} onClick={handleClickTab} />
      {!!nickname && (
        <TitleWrapper>
          <EventUTypography typographyKey="body3B" colorKey="black50">
            <BlackText>{nickname}</BlackText> 님을 위한 <BlackText>{categoryNm}</BlackText> 이벤트
            <br />
            <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
              {Math.min(totalEventCnt, 9999) || 0}건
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
                    onClick={() => handleClickBrandPrizeItem(brandPrizeData.keyword_id)}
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
