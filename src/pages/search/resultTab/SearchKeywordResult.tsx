import React from 'react';
import { styled } from '@mui/material';
import { InfiniteScroll } from '../../../components';
import SearchBrandPrizeItem from '../component/SearchBrandPrizeItem';
import { useSearchParams } from 'react-router-dom';
import { SearchOptions } from 'Search';
import { useInfiniteQuery } from '@tanstack/react-query';
import { SearchService } from '../../../services/searchService';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import SearchBrandSkeleton from '../../../components/skeletons/SearchBrandSkeleton';

interface SearchKeywordResultProps {
  timestamp: number;
}

const SearchResultListContainer = styled('div')({
  marginTop: '102px',
  padding: '16px 20px 40px',
});
const ResultTitle = styled('div')(({ theme }) => ({
  ...theme.typography.body1B,
  marginBottom: '20px',
  lineHeight: '24px',
  color: theme.palette.black80.main,
}));
const ResultItemsWrapper = styled('div')({
  display: 'grid',
  rowGap: '36px',
  marginBottom: '36px',
});

const SearchKeywordResult = ({ timestamp }: SearchKeywordResultProps) => {
  const navigate = useCustomNavigate();

  const [searchParams, setSearchParms] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord');

  const searchService = new SearchService();

  const searchBrandPrizeResults = async (pageParam: number) => {
    const searchOptions: SearchOptions = {
      index: 'keyword',
      queryType: 'word',
      resultColumn: ['category_id', 'category_nm', 'keyword_id', 'keyword_nm', 'thumbnail_img_url'],
      searchWord: searchWordParam || '',
      timestamp: timestamp,
    };
    return searchService.getInfinitySearchResults({
      ...searchOptions,
      start: pageParam === 1 ? 0 : 20 + (pageParam - 2) * 10,
      size: pageParam === 1 ? 20 : 10,
    });
  };

  const brandPrizeResults = useInfiniteQuery({
    queryKey: ['searchBrandPrizeResults', searchWordParam, timestamp],
    queryFn: ({ pageParam, queryKey }) => searchBrandPrizeResults(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const totalCnt = lastPage.total.value;
      const totalPageLength = totalCnt <= 20 ? 1 : Math.ceil(totalCnt / 10);
      if (totalPageLength > pages.length) {
        return pages.length + 1;
      } else {
        return undefined;
      }
    },
    staleTime: 1000 * 60 * 10,
  });

  const { isPending } = brandPrizeResults;

  const goBrandPrizeDetailPage = (keywordId: number) => {
    navigate(`/event/brand-prize/${keywordId}`);
  };

  return (
    <SearchResultListContainer>
      <ResultTitle>브랜드/경품</ResultTitle>
      {isPending ? (
        <SearchBrandSkeleton listSize={10} />
      ) : (
        <InfiniteScroll useInfiniteQueryResult={brandPrizeResults}>
          {brandPrizeResults.data?.pages.map((group: any, index: number) => (
            <ResultItemsWrapper key={index}>
              {group.hits.map((el: any) => {
                const brandPrizeData = el._source;
                return (
                  <SearchBrandPrizeItem
                    key={brandPrizeData.keyword_id}
                    categoryNm={brandPrizeData.category_nm}
                    keywordNm={brandPrizeData.keyword_nm}
                    thumbnailImgUrl={brandPrizeData.thumbnail_img_url}
                    onClick={() => goBrandPrizeDetailPage(brandPrizeData.keyword_id)}
                  />
                );
              })}
            </ResultItemsWrapper>
          ))}
        </InfiniteScroll>
      )}
    </SearchResultListContainer>
  );
};

export default SearchKeywordResult;
