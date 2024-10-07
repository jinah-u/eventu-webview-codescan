import { Divider } from '@mui/material';
import * as S from './home.style';
import HavePoint from './HavePoint';
import { EventUList } from 'components';
import HomeListItem from './HomeListItem';
import attendance from 'assets/images/pages/benefit/item_attendance.png';
import mission from 'assets/images/pages/benefit/item_mission.png';
import invite from 'assets/images/pages/benefit/item_invite.png';
import magazine from 'assets/images/pages/benefit/item_magazine.png';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import rightArrow from 'assets/images/pages/benefit/lucky_prize_right_arrow.png';
import { useEffect } from 'react';
import { useCheckSession } from '../../../queries/useMemberQuery';

export interface BenefitHomeMenuItem {
  description: { top: string; bottom: string };
  icon: React.ReactNode;
  path: string;
}
type BenefitHomeList = BenefitHomeMenuItem[];
const Benefit = () => {
  const { refetch } = useCheckSession(true);
  const navigate = useCustomNavigate();
  const menuList: BenefitHomeList = [
    {
      description: { top: '하루에 2번! 잊지말고', bottom: '출석체크' },
      icon: <S.LabelItemImg src={attendance} alt="출석" />,
      path: '/benefit/attendance',
    },
    {
      description: { top: '미션 수행하고 포인트 받기', bottom: '오늘의 미션' },
      icon: <S.LabelItemImg src={mission} alt="미션" />,
      path: '/benefit/today-of-mission',
    },
    {
      description: { top: '친구 1명 초대하면 1000P!', bottom: '친구초대!' },
      icon: <S.LabelItemImg src={invite} alt="초대" />,
      path: '/benefit/invite',
    },
    {
      description: { top: '스토리 확인하고 포인트 받기', bottom: '매거진' },
      icon: <S.LabelItemImg src={magazine} alt="매거진" />,
      path: '/benefit/magazine',
    },
  ];
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refetch().then(() => {});
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);
  return (
    <S.BenefitContainer>
      <S.Container>
        <HavePoint />
        <S.LuckyPrizeButton onClick={() => navigate('/benefit/drawing')} aria-label="행운경품 버튼">
          <S.ButtonLabelBox>
            <S.LabelTextBox>
              <S.TopText>포인트로 응모하는</S.TopText>
              <S.BottomText>행운경품</S.BottomText>
            </S.LabelTextBox>
            <S.ItemImg src={rightArrow} width={24} alt="행운경품 화살표" />
          </S.ButtonLabelBox>
        </S.LuckyPrizeButton>
      </S.Container>
      <Divider style={{ borderColor: 'white', margin: '9px 0' }} />
      <S.Container>
        <S.ListHeader>미션하고 포인트 받기!</S.ListHeader>
        <EventUList listType={'benefitHomeList'} display="flex">
          {menuList.map((item, index) => (
            <HomeListItem key={index} {...item} />
          ))}
        </EventUList>
      </S.Container>
    </S.BenefitContainer>
  );
};
export default Benefit;
