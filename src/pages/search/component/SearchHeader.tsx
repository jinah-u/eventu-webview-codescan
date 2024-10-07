import { styled } from '@mui/material';
import { ReactComponent as SearchleftArrow } from 'assets/icons/ico_search_left_arrow.svg';
import SearchInput from './SearchInput';
import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PostMessageService } from '../../../services';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

interface SearchHeaderProps {
  inputText: string;
  setInputText?: React.Dispatch<React.SetStateAction<string>>;
  isResearching: boolean;
  setIsResearching: React.Dispatch<React.SetStateAction<boolean>>;
}

const SearchHeaderWrapper = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: 0,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '5px 20px',
  width: '100%',
  backgroundColor: 'white',
  zIndex: 10,
  [theme.breakpoints.down('lg')]: {
    maxWidth: 430,
  },
  [theme.breakpoints.up('lg')]: {
    maxWidth: 884,
  },
}));
const SearchHeaderContainer = styled('div')({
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
  isResearching,
  setIsResearching,
}: SearchHeaderProps) => {
  const postMessageService = new PostMessageService();
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useCustomNavigate();
  const [searchParams, setSearchParms] = useSearchParams();

  const searchWordParam = searchParams.get('searchWord');

  const [isComposing, setIsComposing] = useState(false);

  const handleDelete = () => {
    inputRef.current?.focus();
    resetInputText();
  };

  const handleOnChange = (value: string) => {
    if (isComposing && !!setInputText) setInputText(value);
  };

  const handleOnFocus = () => {
    if (!!searchWordParam) setIsResearching(true);
    setIsComposing(true);
  };

  const handleBackBtn = () => {
    if (!!searchWordParam && isResearching) setIsResearching(false);
    //else navigate({ pathname: 'back' });
    else postMessageService.postMessage({ type: 'close-page', payload: {} });
  };

  const resetInputText = () => !!inputText && !!setInputText && setInputText('');

  return (
    <SearchHeaderWrapper>
      <SearchHeaderContainer>
        <BackBtn onClick={handleBackBtn} />
        <SearchInput
          ref={inputRef}
          placeholder="이벤트/상품을 검색하세요!"
          value={inputText}
          onChange={e => handleOnChange(e.target.value)}
          onFocus={handleOnFocus}
          deleteBtnClick={handleDelete}
          onCompositionStart={() => setIsComposing(true)}
          onCompositionEnd={() => setIsComposing(false)}
          onKeyDown={() => setIsComposing(true)}
        />
      </SearchHeaderContainer>
    </SearchHeaderWrapper>
  );
};

export default SearchHeader;
