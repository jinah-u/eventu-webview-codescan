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
  minWidth: 280,
  border: `1px solid ${theme.palette.black10.main}`,
  borderRadius: '16px',
  gridTemplateColumns: 'auto 18px',
  boxSizing: 'border-box',
}));

const SearchInputBase = styled(InputBase)(({ theme }) => ({
  ...theme.typography.body1,
  color: theme.palette.black100.main,
}));

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ deleteBtnClick, ...props }, ref) => {
    return (
      <SearchInputContainer>
        <SearchInputBase inputRef={ref} {...props} inputProps={{ maxLength: 15 }} />
        {!!props.value && (
          <EventUIconBtn type="button" aria-label="delete" onClick={deleteBtnClick}>
            <CloseIcon />
          </EventUIconBtn>
        )}
      </SearchInputContainer>
    );
  },
);
export default SearchInput;
