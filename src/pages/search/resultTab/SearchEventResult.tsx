import React from 'react';
import SearchResultList from '../component/SearchResultList';
import { ResultData } from 'Search';
import { Divider } from '@mui/material';

interface SearchEventResultProps {
  searchWord: string;
  resultDatas: ResultData[];
}

const SearchEventResult = ({ searchWord, resultDatas }: SearchEventResultProps) => {
  return (
    <>
      <SearchResultList searchWord={searchWord} resultData={resultDatas[2]} />
    </>
  );
};

export default SearchEventResult;
