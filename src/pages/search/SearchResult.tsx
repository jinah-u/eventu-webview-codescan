import React, { useCallback, useEffect, useState } from 'react';
import { IsShowProps, SearchKeywordResponse } from 'Search';
import useSearchQuery from '../../queries/useSearchQuery';
import { useNavigate, useSearchParams } from 'react-router-dom';
import SearchNoData from './component/SearchNoData';
import SearchResultSelector from './resultTab/SearchResultSelector';
import SearchHeader from './component/SearchHeader';
import { debounce, styled } from '@mui/material';

interface SearchResultProps {
  recentKeywords: Array<string>;
  setRecentKeywords: React.Dispatch<React.SetStateAction<Array<string>>>;
  isResearching: boolean;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
  addRecentKeyword: (searchWord: string) => void;
}

const SearchResultWrapper = styled('div', {
  shouldForwardProp: prop => prop !== 'isShow',
})<IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
}));

const SearchResult = ({
  recentKeywords,
  setRecentKeywords,
  isResearching,
  setIsResearching,
  addRecentKeyword,
}: SearchResultProps) => {
  const [searchParams, setSearchParms] = useSearchParams();

  const searchWordParam = searchParams.get('searchWord');

  const [brandPrizeResults, setBrandPrizeResults] = useState<Array<SearchKeywordResponse>>([]);
  const [eventResults, setEventResults] = useState<Array<any>>([]);

  const searchKeyword = useSearchQuery.useGetSearchResultQuery();

  const isSearchResult = brandPrizeResults.length > 0 || eventResults.length > 0;

  useEffect(() => {
    if (!!searchWordParam) {
      handleBrandPrizeResults(searchWordParam);
    }
  }, [searchWordParam]);

  const handleBrandPrizeResults = useCallback(
    debounce((searchWord: string) => {
      searchKeyword
        .mutateAsync({
          index: 'keywords',
          queryType: 'default',
          resultColumn: [
            'category_id',
            'category_nm',
            'keyword_id',
            'keyword_nm',
            'thumbnail_img_url',
          ],
          searchWord: searchWord,
        })
        .then(response => {
          if (response && response.code === '000000')
            setBrandPrizeResults(
              response.result.hits.hits.map(
                (el: any) => el._source,
              ) as Array<SearchKeywordResponse>,
            );
        });
    }, 100),
    [searchKeyword],
  );

  return (
    <SearchResultWrapper isShow={!!searchWordParam && !isResearching}>
      {/*<SearchHeader*/}
      {/*  inputText={!!searchWordParam ? searchWordParam : ''}*/}
      {/*  isResearching={isResearching}*/}
      {/*  setIsResearching={setIsResearching}*/}
      {/*/>*/}

      {/* 검색결과없음 */}
      <SearchNoData
        noSearchResult
        recentKeywords={recentKeywords}
        setRecentKeywords={setRecentKeywords}
        setIsResearching={setIsResearching}
        addRecentKeyword={addRecentKeyword}
        isShow={!!searchWordParam && !isSearchResult}
      />

      {/* 결과목록화면 */}
      <SearchResultSelector
        brandPrizeResults={brandPrizeResults}
        isShow={!!searchWordParam && isSearchResult}
      />
    </SearchResultWrapper>
  );
};
export default SearchResult;
