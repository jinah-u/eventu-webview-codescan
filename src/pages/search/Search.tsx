import React, { useEffect, useState } from 'react';
import SearchActive from './SearchActive';
import SearchResult from './SearchResult';
import { useSearchParams } from 'react-router-dom';
import SearchHeader from './component/SearchHeader';
import { styled } from '@mui/material';

const SearchContiner = styled('div')<{ isBackColor: boolean }>(({ isBackColor, theme }) => ({
  minHeight: 'calc(100vh - 102px)',
  backgroundColor: isBackColor ? theme.palette.black2.main : 'white',
}));

const Search = () => {
  const [searchParams, setSearchParms] = useSearchParams();

  const searchWordParam = searchParams.get('searchWord');
  const recentRecords = localStorage.getItem('recent-keywords');
  const allRecentKeywords: string[] = !!recentRecords ? JSON.parse(recentRecords) : [];

  const [inputText, setInputText] = useState<string>(
    !!searchWordParam && searchWordParam !== 'null' ? searchWordParam : '',
  );
  const [isResearching, setIsResearching] = useState<boolean>(false);
  const [recentKeywords, setRecentKeywords] = useState<string[]>(allRecentKeywords.slice(0, 10));

  useEffect(() => {
    if (!!searchWordParam && searchWordParam !== 'null' && !isResearching) {
      setInputText(searchWordParam);
    }
  }, [isResearching, searchWordParam]);

  const addRecentKeyword = (searchWord: string) => {
    let newRecords = [];
    if (allRecentKeywords.includes(searchWord)) {
      newRecords = [searchWord, ...allRecentKeywords.filter(keyword => keyword !== searchWord)];
    } else {
      newRecords = [searchWord, ...allRecentKeywords];
    }
    setRecentKeywords(newRecords.slice(0, 10));
    localStorage.setItem('recent-keywords', JSON.stringify(newRecords.slice(0, 20)));
  };

  return (
    <SearchContiner isBackColor={!!searchWordParam && !isResearching}>
      <SearchHeader
        inputText={inputText}
        setInputText={setInputText}
        isResearching={isResearching}
        setIsResearching={setIsResearching}
      />
      <SearchActive
        inputText={inputText}
        recentKeywords={recentKeywords}
        setRecentKeywords={setRecentKeywords}
        isResearching={isResearching}
        setIsResearching={setIsResearching}
        addRecentKeyword={addRecentKeyword}
      />
      <SearchResult
        recentKeywords={recentKeywords}
        setRecentKeywords={setRecentKeywords}
        isResearching={isResearching}
        setIsResearching={setIsResearching}
        addRecentKeyword={addRecentKeyword}
      />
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
