import React, { useEffect, useState } from 'react';
import SearchNoData from './component/SearchNoData';
import SearchActiveList from './component/SearchActiveList';
import { IsShowProps, SearchKeywordResponse } from 'Search';
import useSearchQuery from '../../queries/useSearchQuery';
import { styled } from '@mui/material';
import { useSearchParams } from 'react-router-dom';

interface SearchActiveProps {
  inputText: string;
  recentKeywords: Array<string>;
  setRecentKeywords: React.Dispatch<React.SetStateAction<Array<string>>>;
  isResearching: boolean;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
  addRecentKeyword: (searchWord: string) => void;
}

const SearchActiveWrapper = styled('div', {
  shouldForwardProp: prop => prop !== 'isShow',
})<IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
}));

const SearchActive = ({
  inputText,
  recentKeywords,
  setRecentKeywords,
  isResearching,
  setIsResearching,
  addRecentKeyword,
}: SearchActiveProps) => {
  const [searchParams, setSearchParms] = useSearchParams();

  const searchWordParam = searchParams.get('searchWord');

  const [matchKeywords, setMatchKeywords] = useState<Array<SearchKeywordResponse>>([]);

  const searchKeyword = useSearchQuery.useGetSearchResultQuery();

  useEffect(() => {
    !!inputText && handleMatchKeywords(inputText);
  }, [inputText]);

  const handleMatchKeywords = (inputText: string) =>
    searchKeyword
      .mutateAsync({
        index: 'keywords',
        queryType: 'auto',
        resultColumn: ['category_id', 'category_nm', 'keyword_id', 'keyword_nm'],
        searchWord: inputText,
      })
      .then(response => {
        if (response && response.code === '000000')
          setMatchKeywords(
            response.result.hits.hits.map((el: any) => el._source) as Array<SearchKeywordResponse>,
          );
      });

  return (
    <SearchActiveWrapper isShow={!searchWordParam || (!!searchWordParam && isResearching)}>
      {/* 기본(최근검색어) */}
      <SearchNoData
        recentKeywords={recentKeywords}
        setRecentKeywords={setRecentKeywords}
        setIsResearching={setIsResearching}
        addRecentKeyword={addRecentKeyword}
        isShow={!inputText}
      />

      {/* 검색어입력중 */}
      <SearchActiveList
        matchKeywords={matchKeywords}
        setIsResearching={setIsResearching}
        addRecentKeyword={addRecentKeyword}
        isShow={!!inputText && matchKeywords.length > 0}
      />

      {/* 매치단어없음 */}
      <SearchNoData
        noMatchKeyword
        recentKeywords={recentKeywords}
        setRecentKeywords={setRecentKeywords}
        setIsResearching={setIsResearching}
        addRecentKeyword={addRecentKeyword}
        isShow={!!inputText && matchKeywords.length === 0}
      />
    </SearchActiveWrapper>
  );
};
export default SearchActive;
