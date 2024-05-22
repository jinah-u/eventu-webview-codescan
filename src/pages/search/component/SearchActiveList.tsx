import { styled } from '@mui/material';
import { ReactComponent as SearchIcon } from 'assets/icons/ico_search.svg';
import { IsShowProps, Keyword, SearchKeywordResponse } from 'Search';
import { useNavigate } from 'react-router-dom';
import React from 'react';

interface SearchActiveListProps extends IsShowProps {
  matchKeywords: Array<SearchKeywordResponse>;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
  addRecentKeyword: (searchWord: string) => void;
}
interface KeywordLineWrapperProps extends Keyword {
  onClick: () => void;
}

const SearchActiveListWrapper = styled('div', {
  shouldForwardProp: prop => prop !== 'isShow',
})<IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
  padding: '20px 20px 0',
}));
const KeywordLineWrapper = styled('button')({
  display: 'flex',
  alignItems: 'center',
  marginBottom: '16px',
  backgroundColor: 'transparent',
  border: 'none',
});
const IconItem = styled(SearchIcon)(({ theme }) => ({
  marginRight: '16px',
  width: '20px',
  height: '20px',
  color: theme.palette.black60.main,
}));
const KeywordText = styled('div')(({ theme }) => ({
  ...theme.typography.body1,
  color: theme.palette.black100.main,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
}));
const HighLight = styled('span')(({ theme }) => ({
  color: theme.palette.brand50.main,
}));

const KeywordLine = ({ keyword, onClick }: KeywordLineWrapperProps) => {
  return (
    <KeywordLineWrapper onClick={onClick}>
      <IconItem />
      <KeywordText>{keyword}</KeywordText>
    </KeywordLineWrapper>
  );
};

const SearchActiveList = ({
  matchKeywords,
  setIsResearching,
  addRecentKeyword,
  isShow,
}: SearchActiveListProps) => {
  const navigate = useNavigate();

  const handleClickKeyword = (keyword: string) => {
    addRecentKeyword(keyword);
    setIsResearching(false);
    navigate(`/search?searchWord=${keyword}`);
  };

  return (
    <SearchActiveListWrapper isShow={isShow}>
      {matchKeywords.map(matchKeyword => (
        <KeywordLine
          key={matchKeyword.keyword_id}
          keyword={matchKeyword.keyword_nm}
          onClick={() => handleClickKeyword(matchKeyword.keyword_nm)}
        />
      ))}
    </SearchActiveListWrapper>
  );
};

export default SearchActiveList;
