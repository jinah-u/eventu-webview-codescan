import { Search } from 'types';
import { useEffect, useRef } from 'react';
import SearchTotalResult from './SearchTotalResult';
import { styled } from '@mui/material';
import SearchKeywordResult from './SearchKeywordResult';
import SearchEventResult from './SearchEventResult';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ListTabs from '../../../components/lists/ListTabs';
import searchStore from '../../../stores/search.store';

interface SearchResultSelectorProps extends Search.IsShowProps {
  isPending: boolean;
}

const SearchResultSelectorContainer = styled('div')<Search.IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
}));

const ResultsContainer = styled('div')({
  position: 'relative',
  marginTop: '52px',
  width: '100%',
  maxHeight: 'calc(100vh - 102px)',
  overflow: 'scroll',
});

const SearchResultSelector = ({ isShow, isPending }: SearchResultSelectorProps) => {
  const [searchParams] = useSearchParams();
  const webNavigate = useNavigate();

  const searchWordParam = searchParams.get('searchWord')?.trim();
  const activeTab = Number(searchParams.get('activeTab')) || 0;

  const { totalBrandPrizeCnt, totalEventCnt } = searchStore();

  const tabInfo = [
    { text: '전체', value: 0 },
    { text: '브랜드/경품', value: 1, count: totalBrandPrizeCnt },
    { text: '이벤트', value: 2, count: totalEventCnt },
  ];
  const listRef = useRef<HTMLDivElement>(null);

  // 스크롤 초기화
  useEffect(() => {
    if (!!listRef.current) listRef.current.scrollTo(0, 0);
  }, [activeTab, listRef]);

  useEffect(() => {
    if (!isPending) {
      const initialActiveTab =
        !totalBrandPrizeCnt || !totalEventCnt ? (!totalBrandPrizeCnt ? 2 : 1) : 0;
      if (!!searchWordParam) handleClickTab(activeTab || initialActiveTab);
    }
  }, [isPending]);

  const handleClickTab = (activeTab: number) => {
    webNavigate(`/search?searchWord=${searchWordParam}&activeTab=${activeTab}`);
  };

  return (
    <SearchResultSelectorContainer isShow={isShow}>
      <ListTabs
        activeTab={activeTab}
        onClick={handleClickTab}
        tabInfo={tabInfo}
        showCnt
        tabsWrapperStyle={{ position: 'relative', margin: 'auto', top: '52px' }}
      />
      <ResultsContainer ref={listRef}>
        {activeTab === 0 && (
          <SearchTotalResult handleClickTab={handleClickTab} isPending={isPending} />
        )}
        {activeTab === 1 && <SearchKeywordResult />}
        {activeTab === 2 && <SearchEventResult />}
      </ResultsContainer>
    </SearchResultSelectorContainer>
  );
};

export default SearchResultSelector;
