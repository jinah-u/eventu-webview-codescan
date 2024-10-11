import React, { useEffect, useState } from 'react';
import SearchNoData from './component/SearchNoData';
import SearchActiveList from './component/SearchActiveList';
import { Search } from 'types';
import useSearchQuery from '../../queries/useSearchQuery';
import { styled } from '@mui/material';
import { useSearchParams } from 'react-router-dom';

interface SearchActiveProps {
  inputText: string;
  recentKeywords: string[];
  setRecentKeywords: React.Dispatch<React.SetStateAction<string[]>>;
  isResearching: boolean;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
  addRecentKeyword: (searchWord: string) => void;
}

const SearchActiveContainer = styled('div')<Search.IsShowProps>(({ isShow }) => ({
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
  const [searchParams] = useSearchParams();

  const searchWordParam = searchParams.get('searchWord');

  const [matchKeywords, setMatchKeywords] = useState<Search.SearchKeywordResponse[]>([]);

  const searchQuery = useSearchQuery.useGetSearchResultQuery();

  useEffect(() => {
    !!inputText && handleMatchKeywords(inputText);
  }, [inputText]);

  const handleMatchKeywords = (inputText: string) =>
    searchQuery
      .mutateAsync({
        index: 'keyword',
        queryType: 'word',
        resultColumn: ['category_id', 'category_nm', 'keyword_id', 'keyword_nm'],
        searchWord: inputText,
        size: 5,
        isDedupe: true,
      })
      .then(response => {
        if (response && response.code === '000000')
          setMatchKeywords(
            response.result.hits.hits.map(
              (el: any) => el._source,
            ) as Search.SearchKeywordResponse[],
          );
      });

  return (
    <SearchActiveContainer isShow={!searchWordParam || (!!searchWordParam && isResearching)}>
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
        inputText={inputText}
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
    </SearchActiveContainer>
  );
};
export default SearchActive;
