import { IsShowProps, SearchEventResponse, SearchKeywordResponse } from 'Search';
import SearchResultTabs from '../component/SearchResultTabs';
import React, { useState } from 'react';
import SearchTotalResult from './SearchTotalResult';
import { styled } from '@mui/material';
import SearchKeywordResult from './SearchKeywordResult';
import SearchEventResult from './SearchEventResult';

interface SearchResultSelectorProps {
  totalBrandPrizeResults: Array<SearchKeywordResponse>;
  totalEventResults: Array<SearchEventResponse>;
  totalBrandPrizeCnt: number;
  totalEventCnt: number;
  isShow: boolean;
}

const SearchResultSelectorWrapper = styled('div', {
  shouldForwardProp: prop => prop !== 'isShow',
})<IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
}));
const ResultContiner = styled('div')(({ theme }) => ({
  paddingTop: '16px',
  backgroundColor: theme.palette.black2.main,
}));

const SearchResultSelector = ({
  totalBrandPrizeResults,
  totalEventResults,
  totalBrandPrizeCnt,
  totalEventCnt,
  isShow,
}: SearchResultSelectorProps) => {
  const tabInfo = [
    { text: '전체', value: 0 },
    { text: '브랜드/경품', value: 1 },
    { text: '이벤트', value: 2 },
  ];

  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <SearchResultSelectorWrapper isShow={isShow}>
      <SearchResultTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabInfo={tabInfo}
        totalBrandPrizeCnt={totalBrandPrizeCnt}
        totalEventCnt={totalEventCnt}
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
    </SearchResultSelectorWrapper>
  );
};

export default SearchResultSelector;
