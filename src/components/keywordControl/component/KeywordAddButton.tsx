import { styled } from '@mui/material';

const Container = styled('div')`
  display: flex;
  text-align: center;
  cursor: pointer;
  align-items: center;
  color: ${({ theme }) => theme.palette.brand40.main};
  background-color: ${({ theme }) => theme.palette.brand5.main};
  outline: none;
  border-radius: 12px;
  min-width: 56px;
  height: 56px;
`;
const ContentWrapper = styled('div')(({ theme }) => ({
  ...theme.typography.subHeading,
  color: theme.palette.brand50.main,
  width: '100%',
}));

interface KeywordAddButtonProps {
  onClick?: () => any;
}
const KeywordAddButton = ({ onClick }: KeywordAddButtonProps) => {
  return (
    <Container onClick={onClick}>
      <ContentWrapper>+</ContentWrapper>
    </Container>
  );
};

export default KeywordAddButton;
