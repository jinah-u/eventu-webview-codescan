import { styled } from '@mui/material';
import { ReactComponent as SearchIcon } from 'assets/icons/ico_search.svg';
import { Keyword, SearchKeywordResponse } from 'Search';

interface SearchActiveProps {
  inputText: string;
  matchKeywords: Array<SearchKeywordResponse>;
  fixToSearchWord: (keyword: string) => void;
}
interface KeywordLineWrapperProps extends Keyword {
  onClick: () => void;
}

const SearchActiveWrapper = styled('div')({
  padding: '20px 20px 0',
});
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

const SearchActive = ({ matchKeywords, fixToSearchWord }: SearchActiveProps) => {
  const handleClickKeyword = (keyword: string) => {
    fixToSearchWord(keyword);
  };

  return (
    <SearchActiveWrapper>
      {matchKeywords.map(matchKeyword => (
        <KeywordLine
          key={matchKeyword.keyword_id}
          keyword={matchKeyword.keyword_nm}
          onClick={() => handleClickKeyword(matchKeyword.keyword_nm)}
        />
      ))}
    </SearchActiveWrapper>
  );
};

export default SearchActive;
