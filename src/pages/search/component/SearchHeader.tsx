import { styled } from '@mui/material';
import { ReactComponent as SearchleftArrow } from 'assets/icons/ico_search_left_arrow.svg';
import SearchInput from './SearchInput';
import { useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PostMessageService } from '../../../services';
import searchStore from '../../../stores/search.store';
import TrackingService from '../../../services/trackingService';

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

const SearchHeader = () => {
  const navigate = useNavigate();
  const trackingService = new TrackingService();
  const postMessageService = new PostMessageService();
  const inputRef = useRef<HTMLInputElement>(null);

  const [searchParams] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord');
  const activeTab = Number(searchParams.get('activeTab')) || 0;

  const { inputText, setInputText, isResearching, setIsResearching, addRecentKeyword } =
    searchStore();

  const [isComposing, setIsComposing] = useState(false);

  const handleDelete = () => {
    const tempInp = document.createElement('input');
    document.body.appendChild(tempInp);
    tempInp.focus();

    setTimeout(() => {
      inputRef.current?.focus();
      tempInp.remove();
      resetInputText();
    });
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    if (e.key === 'Enter') submitText();
    else setIsComposing(true);
  };

  const submitText = () => {
    inputRef.current?.blur();
    !!inputText.trim() && addRecentKeyword(inputText);
    setIsResearching(false);
    !!inputText.trim() && trackingService.track({ searchWord: inputText });
    if (searchWordParam === inputText)
      navigate(`/search?searchWord=${inputText}&activeTab=${activeTab}`);
    else navigate(`/search?searchWord=${inputText}`);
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
          onKeyDown={e => handleKeyDown(e)}
          enterKeyHint={'search'}
          onSubmit={() => submitText()}
        />
      </SearchHeaderContainer>
    </SearchHeaderWrapper>
  );
};

export default SearchHeader;
