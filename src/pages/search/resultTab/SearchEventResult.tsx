import React from 'react';
import SearchResultList from '../component/SearchResultList';
import { ResultData } from 'Search';
import { Divider } from '@mui/material';

interface SearchEventResultProps {
  resultDatas: ResultData[];
}

const SearchEventResult = ({ resultDatas }: SearchEventResultProps) => {
  return (
    <>
      <SearchResultList resultData={resultDatas[2]} />
    </>
  );
};

export default SearchEventResult;
