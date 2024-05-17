import React from 'react';
import SearchResultList from '../component/SearchResultList';
import { ResultData } from 'Search';
import { Divider } from '@mui/material';

interface SearchTotalResultProps {
  searchWord: string;
  setActiveTab: React.Dispatch<React.SetStateAction<number>>;
  resultDatas: ResultData[];
}

const SearchTotalResult = ({ searchWord, setActiveTab, resultDatas }: SearchTotalResultProps) => {
  return (
    <>
      <SearchResultList
        searchWord={searchWord}
        setActiveTab={setActiveTab}
        resultData={resultDatas[1]}
        isTotal
      />
      <Divider style={{ margin: '0 0 32px' }} />
      <SearchResultList
        searchWord={searchWord}
        setActiveTab={setActiveTab}
        resultData={resultDatas[2]}
        isTotal
      />
    </>
  );
};

export default SearchTotalResult;
