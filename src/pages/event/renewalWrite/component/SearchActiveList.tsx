import { styled } from '@mui/material';
import { ReactComponent as SearchIcon } from 'assets/icons/ico_search.svg';
import { Search } from 'types';
// import { useNavigate, useSearchParams } from 'react-router-dom';
// import searchStore from 'stores/search.store';
// import TrackingService from 'services/trackingService';

interface SearchActiveListProps extends Search.IsShowProps {
  matchKeywords: Search.SearchKeywordResponse[];
  onKeywordClick?: (keyword: string) => void;
  inputText: string;
}
interface KeywordLineWrapperProps extends Search.Keyword {
  inputText: string;
  onClick: () => void;
}

const SearchActiveListWrapper = styled('div')<Search.IsShowProps>(({ isShow }) => ({
  display: isShow ? 'block' : 'none',
  marginTop: '20px',
}));
const KeywordLineWrapper = styled('button')({
  display: 'flex',
  alignItems: 'center',
  marginBottom: '20px',
  width: '100%',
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
  maxWidth: 'calc(100% - 36px)',
}));
const HighLight = styled('span')(({ theme }) => ({
  color: theme.palette.brand50.main,
}));

const KeywordLine = ({ keyword, inputText, onClick }: KeywordLineWrapperProps) => {
  const lowerKeyword = keyword.toLowerCase();
  const lowerInput = inputText.toLowerCase();
  const startIdx = lowerKeyword.indexOf(lowerInput);
  const endIdx = startIdx + inputText.length - 1;

  return (
    <KeywordLineWrapper onClick={onClick}>
      <IconItem />
      {startIdx >= 0 ? (
        <KeywordText>
          {keyword.slice(0, startIdx)}
          <HighLight>{keyword.slice(startIdx, endIdx + 1)}</HighLight>
          {keyword.slice(endIdx + 1)}
        </KeywordText>
      ) : (
        <KeywordText>{keyword}</KeywordText>
      )}
    </KeywordLineWrapper>
  );
};

const SearchActiveList = ({
  matchKeywords,
  isShow,
  onKeywordClick,
  inputText,
}: SearchActiveListProps) => {
  // const navigate = useNavigate();

  // const [searchParams] = useSearchParams();
  // const searchWordParam = searchParams.get('searchWord')?.trim();
  // const activeTab = Number(searchParams.get('activeTab')) || 0;

  // const trackingService = new TrackingService();

  const handleClickKeyword = (keyword: string) => {
    // addRecentKeyword(keyword);
    // setIsResearching(false);
    // trackingService.track({ searchWord: keyword });
    onKeywordClick && onKeywordClick(keyword);
    // if (searchWordParam === keyword)
    //   navigate(`/search?searchWord=${keyword}&activeTab=${activeTab}`);
    // else navigate(`/search?searchWord=${keyword}`);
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
