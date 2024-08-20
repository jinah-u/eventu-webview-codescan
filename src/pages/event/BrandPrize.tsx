// TODO: 브랜드 경품 페이지 작업자 :강위찬 이나영
import React, { useEffect, useState } from 'react';
import { SearchService } from '../../services/searchService';
import { SearchOptions, TabInfoItem } from 'Search';
import { useInfiniteQuery } from '@tanstack/react-query';
import ListTabs from '../../components/lists/ListTabs';
import { InfiniteScroll } from '../../components';
import { styled } from '@mui/material';
import BrandPrizeItem from '../../components/lists/brandPrizeList/BrandPrizeItem';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import BaseBanner from '../../components/banners/BaseBanner';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { eventStore } from '../../stores';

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
  const [searchParmas] = useSearchParams();
  const navigate = useCustomNavigate();
  const webNavigate = useNavigate();

  const applyTypeId = Number(searchParmas.get('applyTypeId')) || 0;

  const [tabInfo, setTabInfo] = useState<TabInfoItem[]>([{ text: '전체', value: 0 }]);
  const [timestamp, setTimestamp] = useState<number>(Date.now());

  const { applyTypes } = eventStore();

  const searchService = new SearchService();

  // 스크롤 초기화
  useEffect(() => {
    setTimeout(() => window.scrollTo(0, 0), 0);
  }, [applyTypeId]);

  // 탭바 제어
  useEffect(() => {
    const sortedApplyTypes = applyTypes
      .filter(el => el.displayYn === 'Y')
      .sort((a, b) => b.displayOrder - a.displayOrder);
    const newTabInfoData = sortedApplyTypes.map(el => {
      return { text: el.label, value: el.value };
    });
    !!newTabInfoData && setTabInfo([{ text: '전체', value: 0 }, ...newTabInfoData]);
  }, [applyTypes]);

  const searchBrandPrizes = async (pageParam: number) => {
    const searchOptions: SearchOptions = {
      index: 'keyword',
      queryType: 'brandPrize',
      resultColumn: ['keyword_id', 'keyword_nm', 'thumbnail_img_url'],
      timestamp: timestamp,
      applyTypeId: applyTypeId,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 30 + (pageParam - 2) * 9,
      size: pageParam === 1 ? 30 : 9,
    });
  };

  const brandPrizes = useInfiniteQuery({
    queryKey: ['brandPrizes', applyTypeId, timestamp],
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

  const handleClickTab = (applyTypeId: number) => {
    webNavigate(`/event/brand-prize?applyTypeId=${applyTypeId}`);
  };

  const handleClickBrandPrizeItem = (keywordId: number) => {
    navigate(`/event/brand-prize/${keywordId}`);
  };

  return (
    <BrandPrizeContainer>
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
      <ListTabs activeTab={applyTypeId} tabInfo={tabInfo} onClick={handleClickTab} />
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
