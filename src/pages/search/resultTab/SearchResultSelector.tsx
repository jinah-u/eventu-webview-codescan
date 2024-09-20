import { IsShowProps, SearchEventResponse, SearchKeywordResponse } from 'Search';
import React, { useEffect } from 'react';
import SearchTotalResult from './SearchTotalResult';
import { styled } from '@mui/material';
import SearchKeywordResult from './SearchKeywordResult';
import SearchEventResult from './SearchEventResult';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ListTabs from '../../../components/lists/ListTabs';

interface SearchResultSelectorProps extends IsShowProps {
  totalBrandPrizeResults: SearchKeywordResponse[];
  totalEventResults: SearchEventResponse[];
  totalBrandPrizeCnt: number;
  totalEventCnt: number;
  timestamp: number;
  isPending: boolean;
}

const SearchResultSelectorContainer = styled('div')<IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
}));

const SearchResultSelector = ({
  totalBrandPrizeResults,
  totalEventResults,
  totalBrandPrizeCnt,
  totalEventCnt,
  isShow,
  timestamp,
  isPending,
}: SearchResultSelectorProps) => {
  const tabInfo = [
    { text: '전체', value: 0 },
    { text: '브랜드/경품', value: 1, count: totalBrandPrizeCnt },
    { text: '이벤트', value: 2, count: totalEventCnt },
  ];

  const [searchParams, setSearchParms] = useSearchParams();
  const webNavigate = useNavigate();

  const searchWordParam = searchParams.get('searchWord');
  const activeTab = Number(searchParams.get('activeTab')) || 0;

  useEffect(() => {
    const initialActiveTab =
      !totalBrandPrizeCnt || !totalEventCnt ? (!totalBrandPrizeCnt ? 2 : 1) : 0;
    if (!!searchWordParam) handleClickTab(initialActiveTab);
  }, [totalBrandPrizeResults, totalEventResults]);

  // 스크롤 초기화
  useEffect(() => {
    setTimeout(() => window.scrollTo(0, 0), 0);
  }, [activeTab]);

  const handleClickTab = (activeTab: number) => {
    webNavigate(`/search?searchWord=${searchWordParam}&activeTab=${activeTab}`);
  };

  return (
    <SearchResultSelectorContainer isShow={isShow}>
      <ListTabs
        activeTab={activeTab}
        onClick={handleClickTab}
        tabInfo={tabInfo}
        showCnt
        tabsWrapperStyle={{ position: 'fixed', margin: 'auto', top: '52px' }}
      />
      {activeTab === 0 && (
        <SearchTotalResult
          handleClickTab={handleClickTab}
          totalBrandPrizeResults={totalBrandPrizeResults}
          totalEventResults={totalEventResults}
          totalBrandPrizeCnt={totalBrandPrizeCnt}
          totalEventCnt={totalEventCnt}
          isPending={isPending}
        />
      )}
      {activeTab === 1 && <SearchKeywordResult timestamp={timestamp} />}
      {activeTab === 2 && <SearchEventResult timestamp={timestamp} />}
    </SearchResultSelectorContainer>
  );
};

export default SearchResultSelector;
