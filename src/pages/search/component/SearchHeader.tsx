import { styled } from '@mui/material';
import { ReactComponent as SearchleftArrow } from 'assets/icons/ico_search_left_arrow.svg';
import SearchInput from './SearchInput';
import { useNavigate } from 'react-router-dom';

interface SearchHeaderProps {
  inputText: string;
  setInputText: React.Dispatch<React.SetStateAction<string>>;
  searchWord: string;
  setSearchWord: React.Dispatch<React.SetStateAction<string>>;
  isResearching: boolean;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
}

const SearchHeaderContainer = styled('div')({
  position: 'sticky',
  top: 0,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '5px 20px',
  backgroundColor: 'white',
  zIndex: 10,
});
const SearchHeaderWrapper = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingRight: '8px',
  width: '100%',
});
const BackBtn = styled(SearchleftArrow)({
  marginRight: '12px',
});

const SearchHeader = ({
  inputText,
  setInputText,
  searchWord,
  setSearchWord,
  isResearching,
  setIsResearching,
}: SearchHeaderProps) => {
  const navigate = useNavigate();

  const handleDelete = () => {
    resetInputText();
    resetSearchWord();
  };

  const handleOnChange = (value: string) => {
    setInputText(value);
    resetSearchWord();
  };

  const handleOnFocus = () => {
    if (!inputText) {
      setInputText(searchWord);
      setIsResearching(true);
      resetSearchWord();
    }
  };

  const handleBackBtn = () => {
    if (isResearching) {
      window.location.reload();
    } else navigate('/');
  };

  const resetInputText = () => !!inputText && setInputText('');
  const resetSearchWord = () => !!searchWord && setSearchWord('');

  return (
    <SearchHeaderContainer>
      <SearchHeaderWrapper>
        <BackBtn onClick={handleBackBtn} />
        <SearchInput
          placeholder="이벤트/상품을 검색하세요!"
          value={inputText || searchWord}
          onChange={e => handleOnChange(e.target.value)}
          onFocus={handleOnFocus}
          deleteBtnClick={handleDelete}
        />
      </SearchHeaderWrapper>
    </SearchHeaderContainer>
  );
};

export default SearchHeader;
