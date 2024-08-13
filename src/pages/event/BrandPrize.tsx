// TODO: 브랜드 경품 페이지 작업자 :강위찬 이나영
import React, { useEffect, useState } from 'react';
import useSearchQuery from '../../queries/useSearchQuery';
import { SearchService } from '../../services/searchService';
import { SearchOptions, TabInfoItem } from 'Search';
import { useInfiniteQuery } from '@tanstack/react-query';
import ListTabs from '../../components/lists/ListTabs';
import { InfiniteScroll } from '../../components';
import { styled } from '@mui/material';
import BrandPrizeItem from '../../components/lists/brandPrizeList/BrandPrizeItem';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import BaseBanner from '../../components/banners/BaseBanner';

const BrandPrizeContainer = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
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
  const navigate = useCustomNavigate();

  const [activeTab, setActiveTab] = useState<number>(0);
  const [tabInfo, setTabInfo] = useState<TabInfoItem[]>([{ text: '전체', value: 0 }]);

  const eventApplyTypes = useSearchQuery.useGetEventApplyTypes();
  const searchService = new SearchService();

  // 스크롤 제어
  useEffect(() => {
    // 상세페이지 스크롤 정보 초기화
    resetAllDetailScrollPosition();

    // 불러오기
    const yPosition = sessionStorage.getItem(`list-scroll-${activeTab}`);
    if (!!yPosition) setTimeout(() => window.scrollTo(0, Number(yPosition)), 0);

    const prevActiveTab = sessionStorage.getItem('list-tab-0');
    if (!!prevActiveTab) {
      setActiveTab(Number(prevActiveTab));
      sessionStorage.removeItem('list-tab-0');
    }

    // 저장
    const handleScroll = () =>
      sessionStorage.setItem(`list-scroll-${activeTab}`, window.scrollY.toString());
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeTab]);

  // 탭바 제어
  useEffect(() => {
    const newTabInfoData = eventApplyTypes.data?.map(el => {
      return {
        text: el.eventApplyTypeNm,
        value: el.eventApplyTypeId,
        count: el.eventCnt || 0,
      };
    });
    !!newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [eventApplyTypes.data]);

  const searchBrandPrizes = async (pageParam: number) => {
    const searchOptions: SearchOptions = {
      index: 'keyword',
      queryType: 'brandPrize',
      resultColumn: ['keyword_id', 'keyword_nm', 'thumbnail_img_url'],
      applyTypeId: activeTab,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 30 + (pageParam - 2) * 9,
      size: pageParam === 1 ? 30 : 9,
    });
  };

  const brandPrizes = useInfiniteQuery({
    queryKey: ['brandPrizes', activeTab],
    queryFn: ({ pageParam, queryKey }) => searchBrandPrizes(pageParam),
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

  const resetAllDetailScrollPosition = () => {
    for (let i = 0; i < 14; i++) {
      const data = sessionStorage.getItem(`list-scroll-detail-${i}`);
      if (!!data) sessionStorage.removeItem(`list-scroll-detail-${i}`);
    }
  };

  const handleClickBrandPrizeItem = (keywordId: number) => {
    sessionStorage.setItem('list-tab-0', activeTab.toString());
    navigate(`/event/brand-prize/${keywordId}`);
  };

  return (
    <BrandPrizeContainer>
      {/* 배너 광고 */}
      <BaseBanner
        bannerInfo={[
          {
            bannerId: 0,
            bannerNm: '',
            bannerTypeCd: '',
            linkUrl: '/',
            orderNum: 0,
            bannerImgUrl: 'https://dev-bimg.eventu.co.kr/images/banner/temp/temp2.png',
          },
        ]}
        ratio={{ x: 360, y: 124 }}
      />
      <ListTabs activeTab={activeTab} setActiveTab={setActiveTab} tabInfo={tabInfo} />
      <BrandPrizeListWrapper useInfiniteQueryResult={brandPrizes}>
        {brandPrizes.data?.pages.map((group: any, index: number) => (
          <BrandPrizeItemsWrapper key={index}>
            {group.hits.map((el: any) => {
              const brandPrizeData = el._source;
              return (
                <BrandPrizeItem
                  key={brandPrizeData.keyword_id}
                  title={brandPrizeData.keyword_nm}
                  image={brandPrizeData.thumbnail_img_url}
                  onClick={() => handleClickBrandPrizeItem(brandPrizeData.keyword_id)}
                />
              );
            })}
          </BrandPrizeItemsWrapper>
        ))}
      </BrandPrizeListWrapper>
    </BrandPrizeContainer>
  );
};

export default BrandPrize;
