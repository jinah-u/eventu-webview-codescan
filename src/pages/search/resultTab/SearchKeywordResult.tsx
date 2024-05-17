import React from 'react';
import SearchResultList from '../component/SearchResultList';
import { ResultData } from 'Search';
import { Divider } from '@mui/material';

interface SearchKeywordResultProps {
  searchWord: string;
  resultDatas: ResultData[];
}

const SearchKeywordResult = ({ searchWord, resultDatas }: SearchKeywordResultProps) => {
  return (
    <>
      <SearchResultList searchWord={searchWord} resultData={resultDatas[1]} />
    </>
  );
};

export default SearchKeywordResult;
