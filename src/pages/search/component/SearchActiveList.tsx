import { styled } from '@mui/material';
import { ReactComponent as SearchIcon } from 'assets/icons/ico_search.svg';
import { IsShowProps, Keyword, SearchKeywordResponse } from 'Search';
import { useNavigate, useSearchParams } from 'react-router-dom';
import React from 'react';
import TrackingService from '../../../services/trackingService';

interface SearchActiveListProps extends IsShowProps {
  inputText: string;
  matchKeywords: SearchKeywordResponse[];
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
  addRecentKeyword: (searchWord: string) => void;
}
interface KeywordLineWrapperProps extends Keyword {
  inputText: string;
  onClick: () => void;
}

const SearchActiveListWrapper = styled('div')<IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
  marginTop: '52px',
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

const KeywordLine = ({ keyword, inputText, onClick }: KeywordLineWrapperProps) => {
  const prefix = keyword.split(inputText)[0];
  const suffix = keyword.replace(prefix + inputText, '');

  return (
    <KeywordLineWrapper onClick={onClick}>
      <IconItem />
      {keyword.includes(inputText) ? (
        <KeywordText>
          {prefix}
          <HighLight>{inputText}</HighLight>
          {suffix}
        </KeywordText>
      ) : (
        <KeywordText>{keyword}</KeywordText>
      )}
    </KeywordLineWrapper>
  );
};

const SearchActiveList = ({
  inputText,
  matchKeywords,
  setIsResearching,
  addRecentKeyword,
  isShow,
}: SearchActiveListProps) => {
  const navigate = useNavigate();

  const [searchParams, setSearchParms] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord');
  const activeTab = Number(searchParams.get('activeTab')) || 0;

  const trackingService = new TrackingService();

  const handleClickKeyword = (keyword: string) => {
    addRecentKeyword(keyword);
    setIsResearching(false);
    trackingService.track({ searchWord: keyword });
    if (searchWordParam === keyword)
      navigate(`/search?searchWord=${keyword}&activeTab=${activeTab}`);
    else navigate(`/search?searchWord=${keyword}`);
  };

  return (
    <SearchActiveListWrapper isShow={isShow}>
      {matchKeywords.map(matchKeyword => (
        <KeywordLine
          key={matchKeyword.keyword_id}
          keyword={matchKeyword.keyword_nm}
          inputText={inputText}
          onClick={() => handleClickKeyword(matchKeyword.keyword_nm)}
        />
      ))}
    </SearchActiveListWrapper>
  );
};

export default SearchActiveList;
