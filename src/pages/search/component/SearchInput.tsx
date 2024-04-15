import { InputBase, InputBaseProps, styled } from '@mui/material';
import EventUIconBtn from 'components/buttons/EventUIconBtn';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';

interface SearchInputProps extends InputBaseProps {
  deleteBtnClick?: () => void;
}
const SearchInputContainer = styled('div')(({ theme }) => ({
  width: '100%',
  minWidth: 280,
  border: `1px solid ${theme.palette.black10.main}`,
  borderRadius: '16px',
  padding: '6px 16px',
  display: 'grid',
  gridTemplateColumns: 'auto 18px',
}));
const SearchInputBase = styled(InputBase)(({ theme }) => ({
  ...theme.typography.body1,
}));
const SearchInput = ({ deleteBtnClick, ...props }: SearchInputProps) => (
  <SearchInputContainer>
    <SearchInputBase {...props} />
    <EventUIconBtn type="button" aria-label="delete" onClick={deleteBtnClick}>
      <CloseIcon />
    </EventUIconBtn>
  </SearchInputContainer>
);
export default SearchInput;
