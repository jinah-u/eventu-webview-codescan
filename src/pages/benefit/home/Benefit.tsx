import * as S from './home.style';
import HavePoint from './HavePoint';
import { EventUBtn, EventUList } from 'components';
import HomeListItem from './HomeListItem';
import attendance from 'assets/images/pages/benefit/item_attendance.png';
import mission from 'assets/images/pages/benefit/item_mission.png';
import invite from 'assets/images/pages/benefit/item_invite.png';
import magazine from 'assets/images/pages/benefit/item_magazine.png';

import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useEffect } from 'react';
import { useCheckSession } from '../../../queries/useMemberQuery';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

export interface BenefitHomeMenuItem {
  description: { top: string; bottom: string };
  icon: React.ReactNode;
  path: string;
}
type BenefitHomeList = BenefitHomeMenuItem[];
const Benefit = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  //firebase analytics 혜택탭 페이지 도달시
  useEffect(() => {
    logAnalyticsEvent({ eventName: 'benefit_view_list' });
  }, []);

  const { refetch } = useCheckSession(true);
  const navigate = useCustomNavigate();
  const menuList: BenefitHomeList = [
    {
      description: { top: '출석체크', bottom: '매주 연속 출석 도전!' },
      icon: (
        <S.LabelItemImg>
          <img src={attendance} alt="출석" />
        </S.LabelItemImg>
      ),
      path: '/benefit/attendance',
    },
    {
      description: { top: '오늘의 미션', bottom: '미션 수행하고 포인트 받기' },
      icon: (
        <S.LabelItemImg>
          <img src={mission} alt="미션" />
        </S.LabelItemImg>
      ),
      path: '/benefit/today-of-mission',
    },
    {
      description: { top: '친구초대!', bottom: '친구 1명 초대하면 1000P!' },
      icon: (
        <S.LabelItemImg>
          <img src={invite} alt="초대" />
        </S.LabelItemImg>
      ),
      path: '/benefit/invite',
    },
    {
      description: { top: '매거진', bottom: '스토리 확인하고 포인트 받기' },
      icon: (
        <S.LabelItemImg>
          <img src={magazine} alt="매거진" />
        </S.LabelItemImg>
      ),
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
        <S.LuckyPrizeContainer>
          <S.LuckyPrizeInner>
            <S.LuckyPrizeDescContainer>
              <S.LuckyPrizeTitle>포인트로 응모하는</S.LuckyPrizeTitle>
              <S.LuckyPrizeSubTitle>행운경품</S.LuckyPrizeSubTitle>
            </S.LuckyPrizeDescContainer>
            <S.LuckyPrizeIcon />
          </S.LuckyPrizeInner>
          <EventUBtn
            onClick={() => navigate('/benefit/drawing')}
            aria-label="행운경품 버튼"
            buttontype="primaryFilled"
            style={{ height: '40px', fontSize: '14px' }}
            fullWidth>
            응모하기
          </EventUBtn>
        </S.LuckyPrizeContainer>
        <S.MenuList>
          <EventUList listType={'benefitHomeList'} display="flex">
            {menuList.map((item, index) => (
              <HomeListItem key={index} {...item} />
            ))}
          </EventUList>
        </S.MenuList>
      </S.Container>
    </S.BenefitContainer>
  );
};
export default Benefit;
