import { styled } from '@mui/material';
import { useThrottle } from 'hooks/useThrottle';
import { ReactComponent as RightArrowIcon } from 'assets/icons/benefit_mission_right_arrow.svg';
import { eventUColor } from '../../../../constants/colors';

const S = {
  Container: styled('div')`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  `,
  Inner: styled('div')`
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    gap: 16px;
    justify-content: space-between;
  `,
  DescContainer: styled('div')`
    display: flex;
    flex-flow: column;
    gap: 4px;
  `,
  SubTitle: styled('span')<{ subTitleColor?: string }>(({ theme, subTitleColor }) => ({
    ...theme.typography.body2,
    color: subTitleColor ? subTitleColor : eventUColor.black50,
  })),
  Title: styled('span')(({ theme }) => ({ ...theme.typography.body1M })),
  Icon: styled('div')`
    width: 54px;
    height: 54px;
    background-color: ${({ theme }) => theme.palette.black2.main};
    border-radius: 16px;
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: center;
    > img {
      width: 36px;
      height: 36px;
    }
  `,
};
const ArrowIcon = RightArrowIcon;

interface EventMenuProps {
  subTitle: string;
  title: string;
  icon: React.ReactNode;
  onClick?: () => unknown;
  style?: React.CSSProperties;
  subTitleColor?: string;
}

const EventMenu = ({ subTitle, subTitleColor, title, icon, onClick, ...props }: EventMenuProps) => {
  const throttle = useThrottle();

  return (
    <S.Container onClick={throttle(onClick, 500)} {...props}>
      <S.Inner>
        <S.Icon>{icon}</S.Icon>
        <S.DescContainer>
          <S.Title>{title}</S.Title>
          <S.SubTitle subTitleColor={subTitleColor}>{subTitle}</S.SubTitle>
        </S.DescContainer>
      </S.Inner>
      <ArrowIcon />
    </S.Container>
  );
};

export default EventMenu;
