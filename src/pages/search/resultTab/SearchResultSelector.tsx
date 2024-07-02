import { IsShowProps, SearchEventResponse, SearchKeywordResponse } from 'Search';
import React, { useEffect, useState } from 'react';
import SearchTotalResult from './SearchTotalResult';
import { styled } from '@mui/material';
import SearchKeywordResult from './SearchKeywordResult';
import SearchEventResult from './SearchEventResult';
import { useSearchParams } from 'react-router-dom';
import ListTabs from '../../../components/lists/ListTabs';

interface SearchResultSelectorProps {
  totalBrandPrizeResults: Array<SearchKeywordResponse>;
  totalEventResults: Array<SearchEventResponse>;
  totalBrandPrizeCnt: number;
  totalEventCnt: number;
  isResearching: boolean;
  isShow: boolean;
}

const SearchResultSelectorContainer = styled('div')<{ isShow: boolean }>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
}));
const ResultContiner = styled('div')(({ theme }) => ({
  paddingTop: '16px',
}));

const SearchResultSelector = ({
  totalBrandPrizeResults,
  totalEventResults,
  totalBrandPrizeCnt,
  totalEventCnt,
  isResearching,
  isShow,
}: SearchResultSelectorProps) => {
  const tabInfo = [
    { text: '전체', value: 0 },
    { text: '브랜드/경품', value: 1, count: totalBrandPrizeCnt },
    { text: '이벤트', value: 2, count: totalEventCnt },
  ];

  const [searchParams, setSearchParms] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord');

  const [activeTab, setActiveTab] = useState<number>(0);

  useEffect(() => {
    const initialActiveTab =
      !totalBrandPrizeCnt || !totalEventCnt ? (!totalBrandPrizeCnt ? 2 : 1) : 0;
    setActiveTab(initialActiveTab);
  }, [totalBrandPrizeCnt, totalEventCnt]);

  useEffect(() => {
    screenReset();
  }, [searchWordParam]);

  useEffect(() => {
    const handleScroll = () => {
      if (!isResearching)
        sessionStorage.setItem(`search-result-${activeTab}`, window.scrollY.toString());
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeTab, isResearching]);

  useEffect(() => {
    const yPosition = sessionStorage.getItem(`search-result-${activeTab}`);
    if (!!yPosition && !isResearching) setTimeout(() => window.scrollTo(0, Number(yPosition)), 0);
  }, [activeTab, isResearching]);

  const screenReset = () => {
    window.scrollTo(0, 0);
    sessionStorage.removeItem(`search-result-0`);
    sessionStorage.removeItem(`search-result-1`);
    sessionStorage.removeItem(`search-result-2`);
    setActiveTab(0);
  };

  return (
    <SearchResultSelectorContainer isShow={isShow}>
      <ListTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabInfo={tabInfo}
        showCnt
        tabsWrapperStyle={{ position: 'fixed', margin: 'auto', top: 'auto' }}
      />
      <ResultContiner>
        {activeTab === 0 && (
          <SearchTotalResult
            setActiveTab={setActiveTab}
            totalBrandPrizeResults={totalBrandPrizeResults}
            totalEventResults={totalEventResults}
            totalBrandPrizeCnt={totalBrandPrizeCnt}
            totalEventCnt={totalEventCnt}
          />
        )}
        {activeTab === 1 && <SearchKeywordResult />}
        {activeTab === 2 && <SearchEventResult />}
      </ResultContiner>
    </SearchResultSelectorContainer>
  );
};

export default SearchResultSelector;
