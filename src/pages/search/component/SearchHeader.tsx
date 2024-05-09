import { styled } from '@mui/material';
import SearchInput from './SearchInput';

const SearchHeaderContainer = styled('div')(() => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '5px 20px',
}));

const SearchHeaderWrapper = styled('div')(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  paddingRight: '8px',
}));

const SearchHeader = () => {
  return (
    <SearchHeaderContainer>
      <SearchHeaderWrapper>
        <SearchInput />
      </SearchHeaderWrapper>
    </SearchHeaderContainer>
  );
};

export default SearchHeader;
