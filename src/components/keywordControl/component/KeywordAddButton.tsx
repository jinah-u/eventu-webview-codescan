import { styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';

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
const Wrapper = styled('div')`
  width: 100%;
`;

interface KeywordAddButtonProps {
  onClick?: () => any;
}
const KeywordAddButton = ({ onClick }: KeywordAddButtonProps) => {
  return (
    <Container onClick={onClick}>
      <Wrapper>
        <EventUTypography typographyKey="subHeading" colorKey="brand50">
          +
        </EventUTypography>
      </Wrapper>
    </Container>
  );
};

export default KeywordAddButton;
