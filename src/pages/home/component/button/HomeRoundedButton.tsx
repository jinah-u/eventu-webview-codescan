import { ButtonBase, ButtonProps, styled } from '@mui/material';
import { ArrowIcon } from 'assets/icons/ArrowIcon';
import { ReactComponent as AddIcon } from 'assets/icons/ico_add.svg';

const S = {
  Container: styled(ButtonBase)(({ theme }) => ({
    minWidth: 100,
    maxWidth: 100,
    gap: 8,
    width: '100%',
    ...theme.typography.body3M,
    color: theme.palette.black50.main,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  })),
  Icon: {
    Wrapper: styled('span')(({ theme }) => ({
      borderRadius: '50%',
      width: '36px',
      height: '36px',
      padding: 10,
      backgroundColor: theme.palette.black6.main,
    })),
  },
};

interface HomeRoundedButtonProps extends ButtonProps {
  iconType: 'arrowRight' | 'add';
}

export const HomeRoundedButton = ({ iconType, children, ...props }: HomeRoundedButtonProps) => {
  return (
    <S.Container {...props}>
      <S.Icon.Wrapper>
        {iconType === 'arrowRight' && <ArrowIcon tail height={16} />}
        {iconType === 'add' && <AddIcon width={16} height={16} />}
      </S.Icon.Wrapper>
      {children}
    </S.Container>
  );
};
