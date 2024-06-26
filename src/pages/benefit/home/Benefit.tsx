import { Divider, Stack } from '@mui/material';
import * as S from './home.style';
import HavePoint from './HavePoint';
import { EventUList } from 'components';
import HomeListItem from './HomeListItem';
import { useRoute } from 'hooks';

export interface BenefitHomeMenuItem {
  description: { top: string; bottom: string };
  icon: React.ReactNode;
  pathname: Route.RouteNameType;
}
type BenefitHomeList = BenefitHomeMenuItem[];
const Benefit = () => {
  const navigate = useRoute();
  const menuList: BenefitHomeList = [
    {
      description: { top: '하루에 2번! 잊지말고', bottom: '출석체크' },
      icon: <S.Attendance />,
      pathname: 'attendance',
    },
    {
      description: { top: '미션 수행하고 포인트 받기', bottom: '오늘의 미션' },
      icon: <S.TodayOfMission />,
      pathname: 'todayOfMission',
    },
    {
      description: { top: '친구 1명 초대하면 1000P!', bottom: '친구초대!' },
      icon: <S.FriendInvit />,
      pathname: 'friendInvite',
    },
    {
      description: { top: '스토리 확인하고 포인트 받기', bottom: '매거진' },
      icon: <S.Magazine />,
      pathname: 'magazine',
    },
  ];
  return (
    <Stack divider={<Divider />}>
      <S.Container>
        <HavePoint />
        <S.LuckyPrizeButton onClick={() => navigate({ pathname: 'luckyPrize' })}>
          <S.ButtonLabelBox>
            <S.LabelTextBox>
              <S.TopText>포인트로 응모하는</S.TopText>
              <S.BottomText>행운경품</S.BottomText>
            </S.LabelTextBox>
            <S.ArrowIcon />
          </S.ButtonLabelBox>
        </S.LuckyPrizeButton>
      </S.Container>
      <S.Container>
        <S.ListHeader>미션하고 포인트 받기!</S.ListHeader>
        <EventUList listType={'benefitHomeList'} display="flex">
          {menuList.map((item, index) => (
            <HomeListItem key={index} {...item} />
          ))}
        </EventUList>
      </S.Container>
    </Stack>
  );
};
export default Benefit;
