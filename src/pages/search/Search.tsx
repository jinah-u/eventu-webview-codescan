import SearchHeader from './component/SearchHeader';
import { useEffect, useState } from 'react';
import SearchDefault from './SearchDefault';
import SearchActive from './SearchActive';
import SearchResult from './SearchResult';
import { SearchKeywordResponse } from 'Search';
import useSearchQuery from '../../queries/useSearchQuery';
import { useNavigate, useSearchParams } from 'react-router-dom';

// TODO: 검색 페이지 작업자 : 이나영

const Search = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParms] = useSearchParams();

  const searchWordParam = searchParams.get('searchWord');

  const [inputText, setInputText] = useState<string>('');
  const [searchWord, setSearchWord] = useState<string>(searchWordParam || '');
  const [matchKeywords, setMatchKeywords] = useState<Array<SearchKeywordResponse>>([]);
  const [BrandPrizeResults, setBrandPrizeResults] = useState<Array<SearchKeywordResponse>>([]);
  const [EventResults, setEventResults] = useState<Array<any>>([]);
  const [isSearchResult, setIsSearchResult] = useState<boolean>(false);
  const [isResearching, setIsResearching] = useState<boolean>(false);

  const searchKeyword = useSearchQuery.useGetSearchResultQuery();

  useEffect(() => {
    setIsSearchResult(BrandPrizeResults.length > 0 && EventResults.length > 0);
  }, [BrandPrizeResults, EventResults]);

  useEffect(() => {
    handleMatchKeyword(inputText);
  }, [inputText]);

  useEffect(() => {
    !!searchWord && handleMoveToResult(searchWord);
  }, [searchWord]);

  useEffect(() => {
    if (isResearching) setIsResearching(false);
  }, [searchWordParam]);

  const handleMatchKeyword = (inputText: string) =>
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

  const handleMoveToResult = (searchWord: string) => {
    setInputText('');
    navigate(`/search?searchWord=${searchWord}`);
  };

  return (
    <>
      <SearchHeader
        inputText={inputText}
        setInputText={setInputText}
        searchWord={searchWord}
        setSearchWord={setSearchWord}
        isResearching={isResearching}
        setIsResearching={setIsResearching}
      />

      {/* 기본(최근검색어) */}
      {!inputText && !searchWord && <SearchDefault />}

      {/* 검색어입력중 */}
      {!!inputText && matchKeywords.length > 0 && (
        <SearchActive
          inputText={inputText}
          setSearchWord={setSearchWord}
          matchKeywords={matchKeywords}
        />
      )}

      {/* 매치단어없음 */}
      {!!inputText && matchKeywords.length === 0 && <SearchDefault noMatchKeyword />}

      {/* 검색결과없음 */}
      {!!searchWord && !isSearchResult && <SearchDefault noSearchResult />}

      {/* 결과목록화면 */}
      {!!searchWord && !!isSearchResult && <></>}
    </>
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
