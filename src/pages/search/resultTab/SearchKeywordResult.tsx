import React from 'react';
import SearchResultList from '../component/SearchResultList';
import { ResultData } from 'Search';
import { Divider } from '@mui/material';

interface SearchKeywordResultProps {
  resultDatas: ResultData[];
}

const SearchKeywordResult = ({ resultDatas }: SearchKeywordResultProps) => {
  return (
    <>
      <SearchResultList resultData={resultDatas[1]} />
    </>
  );
};

export default SearchKeywordResult;
