import { styled } from '@mui/material';
import { useThrottle } from 'hooks/useThrottle';
import { EventUBtn } from '../../../../components';
import { eventUColor } from '../../../../constants/colors';

const S = {
  Container: styled('div')`
    display: flex;
    flex-flow: column;
    gap: 16px;
    padding: 20px 20px 24px 20px;
    border-radius: 16px;
    background-color: ${({ theme }) => theme.palette.white.main};
    box-shadow: 0 0 4px 0 rgba(0, 0, 0, 0.1);
  `,
  Inner: styled('div')`
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    justify-content: space-between;
  `,
  DescContainer: styled('div')`
    display: flex;
    flex-direction: column;
    gap: 4px;
  `,
  SubTitle: styled('span')(({ theme }) => ({
    ...theme.typography.body2,
    color: eventUColor.brand90,
  })),
  Title: styled('span')(({ theme }) => ({
    ...theme.typography.body1M,
    color: eventUColor.brand50,
  })),
  Icon: styled('div')`
    width: 40px;
    height: 40px;
    > img {
      width: 100%;
      height: 100%;
    }
  `,
};

interface WritingEventMenuProps {
  subTitle: string;
  title: string;
  icon: React.ReactNode;
  onClick?: () => unknown;
  style?: React.CSSProperties;
}

const WritingEventMenu = ({ subTitle, title, icon, onClick, ...props }: WritingEventMenuProps) => {
  const throttle = useThrottle();

  return (
    <S.Container {...props}>
      <S.Inner>
        <S.DescContainer>
          <S.Title>{title}</S.Title>
          <S.SubTitle>{subTitle}</S.SubTitle>
        </S.DescContainer>
        <S.Icon>{icon}</S.Icon>
      </S.Inner>
      <EventUBtn
        onClick={throttle(onClick, 500)}
        buttontype="primaryFilled"
        style={{ height: '40px', fontSize: '14px' }}
        fullWidth>
        글쓰러 가기
      </EventUBtn>
    </S.Container>
  );
};

export default WritingEventMenu;
