import { useEffect } from 'react';
import SearchActive from './SearchActive';
import SearchResult from './SearchResult';
import { useSearchParams } from 'react-router-dom';
import SearchHeader from './component/SearchHeader';
import { styled } from '@mui/material';
import searchStore from '../../stores/search.store';
import { useCheckSessionM } from 'queries/useMemberQuery';

const SearchContiner = styled('div')<{ isBackColor: boolean }>(({ isBackColor, theme }) => ({
  minHeight: isBackColor ? '100dvh' : 'calc(100vh - 52px)',
  backgroundColor: isBackColor ? theme.palette.black2.main : 'white',
}));

const Search = () => {
  // 로그인 여부 확인
  const { mutate } = useCheckSessionM();
  useEffect(() => {
    mutate();
  }, [mutate]);

  const [searchParams] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord')?.trim();

  const { setInputText, isResearching, resetStates, totalEventCnt, totalBrandPrizeCnt } =
    searchStore();

  useEffect(() => {
    if (!searchWordParam) resetStates();
  }, []);

  useEffect(() => {
    if (!!searchWordParam && searchWordParam !== 'null' && !isResearching) {
      setInputText(searchWordParam);
    }
  }, [isResearching, searchWordParam]);

  return (
    <SearchContiner
      isBackColor={
        !!searchWordParam && !isResearching && (!!totalEventCnt || !!totalBrandPrizeCnt)
      }>
      <SearchHeader />
      <SearchActive />
      <SearchResult />
    </SearchContiner>
  );
};
export default Search;

/*
최근검색어       입력단어없음/검색단어없음/매치단어무관/결과무관
검색어입력중     입력단어있음/검색단어무관/매치단어있음/결과무관
매치단어없음     입력단어있음/검색단어무관/매치단어없음/결과무관
검색결과없음     입력단어무관/검색단어있음/매치단어무관/결과없음
결과목록화면     입력단어무관/검색단어있음/매치단어무관/결과있음
 */
