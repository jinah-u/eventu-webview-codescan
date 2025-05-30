import { styled } from '@mui/material';
// import EventUIconBtn from 'components/buttons/EventUIconBtn';
// import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';
import { forwardRef, ChangeEvent } from 'react';
import EventUInput, { ExtendedEventUInputProps } from 'components/forms/EventUInput';
import { ReactComponent as SearchIcon } from 'assets/icons/ico_search.svg';

interface SearchInputProps extends Omit<ExtendedEventUInputProps, 'onChange' | 'ref'> {
  iconClick?: () => void;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

// const SearchInputContainer = styled('div')(({ theme }) => ({
//   display: 'flex',
//   justifyContent: 'space-between',
//   alignItems: 'center',
//   width: '100%',
//   minWidth: 280,
//   border: `1px solid ${theme.palette.black10.main}`,
//   borderRadius: '16px',
//   gridTemplateColumns: 'auto 18px',
//   boxSizing: 'border-box',
// }));

const SearchInputBase = styled(EventUInput)(({ theme }) => ({
  // ...theme.typography.body1,
  // color: theme.palette.black100.main,
  // height: 'auto',
  // border: 'none',
  // padding: 0,
  // ':focus': {
  //   border: 'none',
  // },
  // '& > input': {
  //   width: '100%',
  //   height: 'auto',
  //   padding: 0,
  // },
}));

const SearchIconBase = styled(SearchIcon)(({ theme }) => ({
  width: '20px',
  height: '20px',
  '& path': {
    fill: theme.palette.black40.main,
  },
}));

const maxLength = 15;

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ iconClick, onChange, ...props }, ref) => {
    return (
      <SearchInputBase
        ref={ref}
        {...props}
        maxLength={maxLength}
        enterKeyHint="search"
        onChange={onChange}
        // endIcon={<SearchIconBase />}
        endButton={<SearchIconBase />}
        onEndButtonClick={iconClick}
      />
    );
  },
);
export default SearchInput;
