import { styled } from '@mui/material';

const S = {
  Container: styled('div')`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 20px 24px 20px;
    background-color: ${({ theme }) => theme.palette.black2.main};
    border-radius: 16px;
  `,
  DescContainer: styled('div')`
    display: flex;
    flex-direction: column;
  `,
  SubTitle: styled('span')<Pick<EventMenuProps, 'subTitleColor'>>(({ theme, subTitleColor }) => ({
    ...theme.typography.body2,
    color: subTitleColor,
  })),
  Title: styled('span')(({ theme }) => ({ ...theme.typography.body1M })),
};

interface EventMenuProps {
  subTitle: string;
  subTitleColor: string;
  title: string;
  icon: React.ReactNode;
  onClick?: () => unknown;
  style?: React.CSSProperties;
}

const EventMenu = ({ subTitle, subTitleColor, title, icon, ...props }: EventMenuProps) => {
  return (
    <S.Container {...props}>
      <S.DescContainer>
        <S.SubTitle subTitleColor={subTitleColor}>{subTitle}</S.SubTitle>
        <S.Title>{title}</S.Title>
      </S.DescContainer>
      {icon}
    </S.Container>
  );
};

export default EventMenu;
