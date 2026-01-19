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
  alignItems: 'center',
  width: '100%',
  gap: 12,
});

const BackBtnWrapper = styled('div')();

const BackBtn = styled(SearchleftArrow)({
  display: 'block',
  width: 24,
  height: 24,
});

const SearchHeader = () => {
  const navigate = useNavigate();
  const trackingService = new TrackingService();
  const postMessageService = new PostMessageService();
  const inputRef = useRef<HTMLInputElement>(null);

  const [searchParams] = useSearchParams();
  const searchWordParam = searchParams.get('searchWord')?.trim();
  const activeTab = Number(searchParams.get('activeTab')) || 0;

  const {
    inputText,
    setInputText,
    isResearching,
    setIsResearching,
    addRecentKeyword,
    setIsSearchInputFocused,
  } = searchStore();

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
    setIsSearchInputFocused(true);
  };

  const handleOnBlur = () => {
    setIsSearchInputFocused(false);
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
    const trimText = inputText.trim();
    if (!trimText) return;

    inputRef.current?.blur();
    setIsResearching(false);
    setIsSearchInputFocused(false);
    addRecentKeyword(trimText);
    trackingService.track({ searchWord: inputText });
    if (searchWordParam === trimText)
      navigate(`/search?searchWord=${encodeURIComponent(trimText)}&activeTab=${activeTab}`);
    else navigate(`/search?searchWord=${encodeURIComponent(trimText)}`);
  };

  const resetInputText = () => !!inputText && !!setInputText && setInputText('');

  return (
    <SearchHeaderWrapper>
      <SearchHeaderContainer>
        <BackBtnWrapper>
          <BackBtn onClick={handleBackBtn} />
        </BackBtnWrapper>
        <SearchInput
          ref={inputRef}
          placeholder="이벤트/상품을 검색하세요!"
          value={inputText}
          onChange={e => handleOnChange(e.target.value)}
          onFocus={handleOnFocus}
          onBlur={handleOnBlur}
          deleteBtnClick={handleDelete}
          onCompositionStart={() => setIsComposing(true)}
          onCompositionEnd={() => setIsComposing(false)}
          onKeyDown={e => handleKeyDown(e)}
          onSubmit={() => submitText()}
        />
      </SearchHeaderContainer>
    </SearchHeaderWrapper>
  );
};

export default SearchHeader;
