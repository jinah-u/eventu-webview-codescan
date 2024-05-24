import { IsShowProps, SearchEventResponse, SearchKeywordResponse } from 'Search';
import SearchResultTabs from '../component/SearchResultTabs';
import React, { useState } from 'react';
import SearchTotalResult from './SearchTotalResult';
import { styled } from '@mui/material';
import SearchKeywordResult from './SearchKeywordResult';
import SearchEventResult from './SearchEventResult';

const testData = {
  categoryNm: '카페',
  keywordNm: '스타벅스 아이스아메리카노 Tall 사이즈 쿠키라떼 초콜릿 모카',
  thumbnailImgUrl:
    'https://s3-alpha-sig.figma.com/img/0278/42ef/0893416675e1063d3e3fd7d7b327f318?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Kgm-gdg0tao03a1W8iLJZV5exCdKYsRu6BwJDezKJP6VjSxH8msimBYTDj61qsk0zx9r4mJzzd8NhisAQOaxgubnwJycrNfpWLmE2xwb6Xx94kEB6ictEe0M0Ne3VMq72y-QB7s4Vcr4MCw-UT3G6uUPF2TlRwQXkTdq8FMjdTDoL5~5oix3fUJg9Sm-6epm5n7RZo-Xn1sh1QWOTl3fLanDnxHxJW-t-YkqoFpWwX2pXE1qVlwymHew7JcMWfzeRNgRkfjuJlCzUUB-ngKOQp5kkRL9cjcwymogbffsvu~VctkgM10bPPP0zFXPsJqv3asmuU5G7GTxQfcIb4c6cg__',
};

interface SearchResultSelectorProps {
  brandPrizeResults: Array<SearchKeywordResponse>;
  eventResults: Array<SearchEventResponse>;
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
  brandPrizeResults,
  eventResults,
  isShow,
}: SearchResultSelectorProps) => {
  const resultDatas = [
    { text: '전체', value: 0 },
    { text: '브랜드/경품', value: 1, data: brandPrizeResults },
    { text: '이벤트', value: 2, data: eventResults },
  ];

  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <SearchResultSelectorWrapper isShow={isShow}>
      <SearchResultTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        resultDatas={resultDatas}
      />
      <ResultContiner>
        {activeTab === 0 && (
          <SearchTotalResult setActiveTab={setActiveTab} resultDatas={resultDatas} />
        )}
        {activeTab === 1 && <SearchKeywordResult resultDatas={resultDatas} />}
        {activeTab === 2 && <SearchEventResult resultDatas={resultDatas} />}
      </ResultContiner>
    </SearchResultSelectorWrapper>
  );
};

export default SearchResultSelector;
