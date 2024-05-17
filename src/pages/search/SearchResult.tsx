import { SearchKeywordResponse } from 'Search';
import SearchResultTabs from './component/SearchResultTabs';
import React, { useState } from 'react';
import SearchTotalResult from './resultTab/SearchTotalResult';
import { styled } from '@mui/material';
import SearchKeywordResult from './resultTab/SearchKeywordResult';
import SearchEventResult from './resultTab/SearchEventResult';

const testData = {
  categoryNm: '카페',
  keywordNm: '스타벅스 아이스아메리카노 Tall 사이즈 쿠키라떼 초콜릿 모카',
  thumbnailImgUrl:
    'https://s3-alpha-sig.figma.com/img/0278/42ef/0893416675e1063d3e3fd7d7b327f318?Expires=1716163200&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=Kgm-gdg0tao03a1W8iLJZV5exCdKYsRu6BwJDezKJP6VjSxH8msimBYTDj61qsk0zx9r4mJzzd8NhisAQOaxgubnwJycrNfpWLmE2xwb6Xx94kEB6ictEe0M0Ne3VMq72y-QB7s4Vcr4MCw-UT3G6uUPF2TlRwQXkTdq8FMjdTDoL5~5oix3fUJg9Sm-6epm5n7RZo-Xn1sh1QWOTl3fLanDnxHxJW-t-YkqoFpWwX2pXE1qVlwymHew7JcMWfzeRNgRkfjuJlCzUUB-ngKOQp5kkRL9cjcwymogbffsvu~VctkgM10bPPP0zFXPsJqv3asmuU5G7GTxQfcIb4c6cg__',
};

interface SearchResultProps {
  searchWord: string;
  brandPrizeResults: Array<SearchKeywordResponse>;
}

const ResultContiner = styled('div')(({ theme }) => ({
  marginTop: '50px',
  paddingTop: '16px',
  backgroundColor: theme.palette.black2.main,
}));

const SearchResult = ({ searchWord, brandPrizeResults }: SearchResultProps) => {
  const resultDatas = [
    { text: '전체', value: 0 },
    { text: '브랜드/경품', value: 1, data: brandPrizeResults },
    { text: '이벤트', value: 2, data: brandPrizeResults },
  ];

  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <>
      <SearchResultTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        resultDatas={resultDatas}
      />
      <ResultContiner>
        {activeTab === 0 && (
          <SearchTotalResult
            searchWord={searchWord}
            setActiveTab={setActiveTab}
            resultDatas={resultDatas}
          />
        )}
        {activeTab === 1 && (
          <SearchKeywordResult searchWord={searchWord} resultDatas={resultDatas} />
        )}
        {activeTab === 2 && <SearchEventResult searchWord={searchWord} resultDatas={resultDatas} />}
      </ResultContiner>
    </>
  );
};

export default SearchResult;
