import React, { useEffect, useState } from 'react';
import SearchNoData from './component/SearchNoData';
import SearchActiveList from './component/SearchActiveList';
import { Search } from 'types';
import useSearchQuery from '../../queries/useSearchQuery';
import { styled } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import searchStore from '../../stores/search.store';

const SearchActiveContainer = styled('div')<Search.IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
}));

const SearchActive = () => {
  const [searchParams] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord')?.trim();

  const { inputText, isResearching } = searchStore();

  const [matchKeywords, setMatchKeywords] = useState<Search.SearchKeywordResponse[]>([]);

  const searchQuery = useSearchQuery.useGetSearchResultQuery();

  useEffect(() => {
    const trimText = inputText.trim();
    if (!!trimText) handleMatchKeywords(trimText);
    else setMatchKeywords([]);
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
      <SearchNoData isShow={!inputText} />

      {/* 검색어입력중 */}
      <SearchActiveList
        matchKeywords={matchKeywords}
        isShow={!!inputText && matchKeywords.length > 0}
      />

      {/* 매치단어없음 */}
      <SearchNoData noMatchKeyword isShow={!!inputText && matchKeywords.length === 0} />
    </SearchActiveContainer>
  );
};
export default SearchActive;
