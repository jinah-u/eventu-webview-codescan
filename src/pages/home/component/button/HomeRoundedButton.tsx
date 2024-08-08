import { Button, ButtonProps, styled } from '@mui/material';
import { CircleArrowIcon } from 'assets/icons/ArrowIcon';

const S = {
  Container: styled(Button)(({ theme }) => ({
    minWidth: 100,
    width: '100%',
    ...theme.typography.body3M,
    color: theme.palette.brand50.main,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    textAlign: 'center',
  })),
};

interface HomeRoundedButtonProps extends ButtonProps {}

export const HomeRoundedButton = ({ children, ...props }: HomeRoundedButtonProps) => {
  return (
    <S.Container {...props}>
      <CircleArrowIcon tail />
      {children}
    </S.Container>
  );
};
