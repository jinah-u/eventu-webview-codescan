import { ButtonBase, styled } from '@mui/material';
import { FixedTopContainer } from 'components/containers/FixedContainer';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { ReactComponent as CloseIcon } from 'assets/icons/secondary_ico_close.svg';

const Container = styled(FixedTopContainer)({
  padding: '10px 20px !important',
});

const FixedTop = () => {
  const navigate = useCustomNavigate();

  const handleClickBackButton = () => {
    navigate(-1);
  };

  return (
    <Container>
      <ButtonBase onClick={handleClickBackButton}>
        <CloseIcon width={32} height={32} />
      </ButtonBase>
    </Container>
  );
};

export default FixedTop;
