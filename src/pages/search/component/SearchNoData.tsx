import RecentKeywords from './RecentKeywords';
import { Divider, styled } from '@mui/material';
import RecommendKeywords from './RecommendKeywords';
import { ReactComponent as NoResultImg } from 'assets/images/list/no_result.svg';
import React from 'react';
import { IsShowProps } from 'Search';

interface SearchNoDataProps extends IsShowProps {
  noMatchKeyword?: boolean;
  noSearchResult?: boolean;
  recentKeywords: Array<string>;
  setRecentKeywords: React.Dispatch<React.SetStateAction<Array<string>>>;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
  addRecentKeyword: (searchWord: string) => void;
}
interface NoResultItemProps {
  noSearchResult: boolean | undefined;
}
interface NoResultImgWrapperProps {
  isWithText: boolean;
}

const SearchNoDataWrapper = styled('div', {
  shouldForwardProp: prop => prop !== 'isShow',
})<IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
  padding: '20px 20px 0',
}));
const NoResultImgWrapper = styled('div', {
  shouldForwardProp: prop => prop !== 'isWithText',
})<NoResultImgWrapperProps>(({ isWithText }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: isWithText ? '152px' : '165px',
}));
const NoResultText = styled('div')(({ theme }) => ({
  ...theme.typography.subHeading,
  marginBottom: '32px',
  textAlign: 'center',
  lineHeight: '32px',
  color: theme.palette.black80.main,
}));

const NoResultItem = ({ noSearchResult }: NoResultItemProps) => (
  <>
    <NoResultImgWrapper isWithText={!!noSearchResult}>
      <NoResultImg />
    </NoResultImgWrapper>
    {noSearchResult && <NoResultText>검색결과가 없어요.</NoResultText>}
  </>
);

const SearchNoData = ({
  noMatchKeyword,
  noSearchResult,
  recentKeywords,
  setRecentKeywords,
  setIsResearching,
  addRecentKeyword,
  isShow,
}: SearchNoDataProps) => {
  return (
    <SearchNoDataWrapper isShow={isShow}>
      {noMatchKeyword || noSearchResult || recentKeywords?.length === 0 ? (
        <NoResultItem noSearchResult={noSearchResult} />
      ) : (
        <>
          <RecentKeywords
            recentKeywords={recentKeywords}
            setRecentKeywords={setRecentKeywords}
            setIsResearching={setIsResearching}
            addRecentKeyword={addRecentKeyword}
          />
          <Divider style={{ marginTop: 0 }} />
        </>
      )}
      <RecommendKeywords
        noSearchResult={noSearchResult}
        setIsResearching={setIsResearching}
        addRecentKeyword={addRecentKeyword}
      />
    </SearchNoDataWrapper>
  );
};

export default SearchNoData;
