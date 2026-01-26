import { InputBase, InputBaseProps, styled } from '@mui/material';
import EventUIconBtn from 'components/buttons/EventUIconBtn';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import React, { forwardRef } from 'react';

interface SearchInputProps extends InputBaseProps {
  deleteBtnClick?: () => void;
}

const SearchInputContainer = styled('div')(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '6px 16px',
  width: '100%',
  height: '42px',
  minWidth: 250,
  border: `1px solid ${theme.palette.black10.main}`,
  borderRadius: '16px',
  gridTemplateColumns: 'auto 18px',
  boxSizing: 'border-box',
}));

const SearchInputBase = styled(InputBase)(({ theme }) => ({
  ...theme.typography.body1,
  width: '100%',
  color: theme.palette.black100.main,
  '& > input': { width: '100%' },
}));

const InputDeleteBtn = styled(EventUIconBtn)({
  height: '100%',
  paddingLeft: '8px',
});

const maxLength = 15;

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ deleteBtnClick, onChange, ...props }, ref) => {
    return (
      <SearchInputContainer>
        <SearchInputBase
          inputRef={ref}
          {...props}
          inputProps={{ maxLength, enterKeyHint: 'search' }}
          onChange={ev => {
            // AOS 키보드에서 인풋이 maxLength를 넘어가는 현상 해결
            if (ev.target.value) {
              ev.target.value = ev.target.value.slice(0, maxLength);
            }
            onChange(ev);
          }}
        />
        {!!props.value && (
          <InputDeleteBtn type="button" aria-label="delete" onClick={deleteBtnClick}>
            <CloseIcon />
          </InputDeleteBtn>
        )}
      </SearchInputContainer>
    );
  },
);
export default SearchInput;
