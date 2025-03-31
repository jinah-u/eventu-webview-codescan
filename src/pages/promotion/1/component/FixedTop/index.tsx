import { ButtonBase, styled } from '@mui/material';
import { ArrowIcon } from 'assets/icons/ArrowIcon';
import { FixedTopContainer } from 'components/containers/FixedContainer';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

const Container = styled(FixedTopContainer)({
  padding: '10px 20px !important',
});

const ArrowWrapper = styled(ButtonBase)(({ theme }) => ({
  width: 32,
  height: 32,
  backgroundColor: '#00000066',
  color: theme.palette.white.main,
  borderRadius: 100,
}));

const FixedTop = () => {
  const navigate = useCustomNavigate();

  const handleClickBackButton = () => {
    navigate(-1);
  };

  return (
    <Container>
      <ArrowWrapper onClick={handleClickBackButton}>
        <ArrowIcon arrowLeft tail />
      </ArrowWrapper>
    </Container>
  );
};

export default FixedTop;
