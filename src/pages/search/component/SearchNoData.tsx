import RecentKeywords from './RecentKeywords';
import { Divider, styled } from '@mui/material';
import RecommendKeywords from './RecommendKeywords';
import noResultImg from '../../../assets/images/list/no_result_search.png';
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

const SearchNoDataContainer = styled('div')<IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
  marginTop: '52px',
  padding: '20px 20px 0',
  height: 'calc(100vh - 52px)',
  backgroundColor: 'white',
}));
const NoResultImgWrapper = styled('div')<{ isWithText: boolean }>(({ isWithText }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: isWithText ? '152px' : '165px',
}));
const NoResultImg = styled('img')({ width: '180px', height: '122px' });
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
      <NoResultImg src={noResultImg} alt={'no search result'} />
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
    <SearchNoDataContainer isShow={isShow}>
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
    </SearchNoDataContainer>
  );
};

export default SearchNoData;
