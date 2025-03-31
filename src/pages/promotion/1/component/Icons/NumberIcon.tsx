import { styled } from '@mui/material';

const Wrapper = styled('div')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 22,
  height: 22,
  borderRadius: 20,
  backgroundColor: theme.palette.black90.main,
}));

const Text = styled('span')(({ theme }) => ({
  fontSize: 12,
  fontWeight: 700,
  fontFamily: 'Gmarket Sans TTF',
  color: theme.palette.white.main,
  paddingTop: 2,
}));

interface Props {
  no: number;
}

const NumberIcon = ({ no }: Props) => {
  return (
    <Wrapper>
      <Text>{no}</Text>
    </Wrapper>
  );
};

export default NumberIcon;
