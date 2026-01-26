import { useEffect } from 'react';
import SearchActive from './SearchActive';
import SearchResult from './SearchResult';
import { useSearchParams } from 'react-router-dom';
import SearchHeader from './component/SearchHeader';
import { styled } from '@mui/material';
import searchStore from '../../stores/search.store';
import { useCheckSessionM } from 'queries/useMemberQuery';
import { PostMessageService } from '../../services';

const HEADER_HEIGHT = 52;
const SearchContainer = styled('div')<{ isBackColor: boolean }>(({ isBackColor, theme }) => ({
  height: '100dvh',
  backgroundColor: isBackColor ? theme.palette.black2.main : 'white',
}));

const SearchContent = styled('div')({
  height: `calc(100dvh - ${HEADER_HEIGHT}px)`,
  overflowY: 'auto',
  WebkitOverflowScrolling: 'touch',
});

const SearchLifter = styled('div')<{ extraHeight?: number }>`
  height: ${({ extraHeight }) => extraHeight ?? 0}px;
`;

const Search = () => {
  // 로그인 여부 확인
  const { mutate } = useCheckSessionM();
  useEffect(() => {
    mutate();
  }, [mutate]);

  //카패드 상태 초기화
  useEffect(() => {
    return () => {
      searchStore.getState().setIsSearchInputFocused(false);
    };
  }, []);

  const msgService = new PostMessageService();
  const [searchParams] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord')?.trim();

  const {
    setInputText,
    isResearching,
    resetStates,
    totalEventCnt,
    totalBrandPrizeCnt,
    isSearchInputFocused,
  } = searchStore();

  const keyboardCompensation =
    msgService.platform.os === 'android' && isSearchInputFocused
      ? Math.max(260, Math.floor(window.innerHeight * 0.4))
      : 0;

  useEffect(() => {
    if (!searchWordParam) resetStates();
  }, []);

  useEffect(() => {
    if (!!searchWordParam && searchWordParam !== 'null' && !isResearching) {
      setInputText(searchWordParam);
    }
  }, [isResearching, searchWordParam]);

  return (
    <SearchContainer
      isBackColor={
        !!searchWordParam && !isResearching && (!!totalEventCnt || !!totalBrandPrizeCnt)
      }>
      <SearchHeader />

      <SearchContent>
        <SearchActive />
        <SearchResult />
        <SearchLifter extraHeight={keyboardCompensation} />
      </SearchContent>
    </SearchContainer>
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
