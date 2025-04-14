import { styled } from '@mui/material';
import { EventUBtn } from 'components';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

const Container = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  padding: '8px 10px !important',
  display: 'flex',
  alignItems: 'center',
  gap: 4,
}));

interface Props {
  onClickWriteCode: () => void;
  onClickShare: () => void;
}

const FixedBottom = ({ onClickShare, onClickWriteCode }: Props) => {
  return (
    <Container>
      <EventUBtn buttontype="primaryFilled2" fullWidth onClick={onClickWriteCode}>
        추천 코드 입력하기
      </EventUBtn>
      <EventUBtn buttontype="primaryFilled" fullWidth onClick={onClickShare}>
        친구 초대하기
      </EventUBtn>
    </Container>
  );
};

export default FixedBottom;
