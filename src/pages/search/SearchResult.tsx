import React, { useCallback, useEffect, useState } from 'react';
import { IsShowProps, SearchEventResponse, SearchKeywordResponse } from 'Search';
import useSearchQuery from '../../queries/useSearchQuery';
import { useSearchParams } from 'react-router-dom';
import SearchNoData from './component/SearchNoData';
import SearchResultSelector from './resultTab/SearchResultSelector';
import { debounce, styled } from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';

interface SearchResultProps {
  recentKeywords: string[];
  setRecentKeywords: React.Dispatch<React.SetStateAction<string[]>>;
  isResearching: boolean;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
  addRecentKeyword: (searchWord: string) => void;
}

const SearchResultContainer = styled('div')<IsShowProps>(({ isShow }) => ({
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

  const queryClient = useQueryClient();
  const searchQuery = useSearchQuery.useGetSearchResultQuery();

  const [totalBrandPrizeResults, setTotalBrandPrizeResults] = useState<SearchKeywordResponse[]>([]);
  const [totalEventResults, setTotalEventResults] = useState<SearchEventResponse[]>([]);
  const [totalBrandPrizeCnt, setTotalBrandPrizeCnt] = useState<number>(0);
  const [totalEventCnt, setTotalEventCnt] = useState<number>(0);
  const [timestamp, setTimestamp] = useState<number>(Date.now());

  const isSearchResult = totalBrandPrizeCnt > 0 || totalEventCnt > 0;

  useEffect(() => {
    return () => {
      queryClient.removeQueries({
        queryKey: ['searchBrandPrizeResults', searchWordParam],
      });
      queryClient.removeQueries({
        queryKey: ['searchEventResults', searchWordParam],
      });
    };
  }, [searchWordParam, queryClient]);

  useEffect(() => {
    if (!!searchWordParam) {
      handleBrandPrizeResults(searchWordParam);
      handleEventResults(searchWordParam);
    }
  }, [searchWordParam]);

  const handleBrandPrizeResults = useCallback(
    debounce((searchWord: string) => {
      searchQuery
        .mutateAsync({
          index: 'keyword',
          queryType: 'word',
          resultColumn: [
            'category_id',
            'category_nm',
            'keyword_id',
            'keyword_nm',
            'thumbnail_img_url',
          ],
          timestamp: timestamp,
          searchWord: searchWord,
          size: 4,
        })
        .then(response => {
          if (response && response.code === '000000')
            setTotalBrandPrizeResults(
              response.result.hits.hits.map((el: any) => el._source) as SearchKeywordResponse[],
            );
          setTotalBrandPrizeCnt(response.result.hits.total.value);
        });
    }, 100),
    [searchQuery],
  );

  const handleEventResults = useCallback(
    debounce((searchWord: string) => {
      searchQuery
        .mutateAsync({
          index: 'event',
          queryType: 'word',
          resultColumn: [
            'event_id',
            'event_nm',
            'apply_type_id',
            'apply_type_nm',
            'apply_platform_id',
            'apply_platform_nm',
            'event_start_dt',
            'event_end_dt',
            'keyword_ids',
            'keyword_nms',
            'thumbnail_img_url',
          ],
          timestamp: timestamp,
          searchWord: searchWord,
          size: 4,
        })
        .then(response => {
          if (response && response.code === '000000')
            setTotalEventResults(
              response.result.hits.hits.map((el: any) => el._source) as SearchEventResponse[],
            );
          setTotalEventCnt(response.result.hits.total.value);
        });
    }, 100),
    [searchQuery],
  );

  return (
    <SearchResultContainer isShow={!!searchWordParam && !isResearching}>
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
        totalBrandPrizeResults={totalBrandPrizeResults}
        totalEventResults={totalEventResults}
        totalBrandPrizeCnt={totalBrandPrizeCnt}
        totalEventCnt={totalEventCnt}
        isShow={!!searchWordParam && isSearchResult}
        timestamp={timestamp}
      />
    </SearchResultContainer>
  );
};
export default SearchResult;
