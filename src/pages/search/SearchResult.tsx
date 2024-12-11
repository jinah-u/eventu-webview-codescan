import React, { useEffect } from 'react';
import { Search } from 'types';
import useSearchQuery from '../../queries/useSearchQuery';
import { useSearchParams } from 'react-router-dom';
import SearchNoData from './component/SearchNoData';
import SearchResultSelector from './resultTab/SearchResultSelector';
import { styled } from '@mui/material';
import { useQueryClient } from '@tanstack/react-query';
import searchStore from '../../stores/search.store';

const SearchResultContainer = styled('div')<Search.IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
}));

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord')?.trim();

  const {
    isResearching,
    setTotalBrandPrizeResults,
    setTotalEventResults,
    totalBrandPrizeCnt,
    setTotalBrandPrizeCnt,
    totalEventCnt,
    setTotalEventCnt,
    timestamp,
    setTimestamp,
    isLoading,
    setIsLoading,
    readyToSearch,
  } = searchStore();

  const queryClient = useQueryClient();
  const { mutateAsync } = useSearchQuery.useGetSearchResultQuery();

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
      readyToSearch();
      setTimestamp(Date.now());
      handleBrandPrizeResults(searchWordParam).then(() => {
        handleEventResults(searchWordParam).then(() => {
          setIsLoading(false);
        });
      });
    }
  }, [searchWordParam]);

  const handleBrandPrizeResults = (searchWord: string) =>
    mutateAsync({
      index: 'keyword',
      queryType: 'word',
      resultColumn: ['category_id', 'category_nm', 'keyword_id', 'keyword_nm', 'thumbnail_img_url'],
      timestamp: timestamp,
      searchWord: searchWord,
      size: 4,
    }).then(response => {
      if (response && response.code === '000000')
        setTotalBrandPrizeResults(
          response.result.hits.hits.map((el: any) => el._source) as Search.SearchKeywordResponse[],
        );
      setTotalBrandPrizeCnt(response.result.hits.total.value);
    });

  const handleEventResults = (searchWord: string) =>
    mutateAsync({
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
        'total_apply_member_cnt',
      ],
      timestamp: timestamp,
      searchWord: searchWord,
      size: 4,
    }).then(response => {
      if (response && response.code === '000000')
        setTotalEventResults(
          response.result.hits.hits.map((el: any) => el._source) as Search.SearchEventResponse[],
        );
      setTotalEventCnt(response.result.hits.total.value);
    });

  return (
    <SearchResultContainer isShow={!!searchWordParam && !isResearching}>
      {/* 검색결과없음 */}
      <SearchNoData noSearchResult isShow={!!searchWordParam && !isSearchResult && !isLoading} />
      {/* 결과목록화면 */}
      <SearchResultSelector isShow={!!searchWordParam && isSearchResult} />
    </SearchResultContainer>
  );
};
export default SearchResult;
