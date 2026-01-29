import * as S from './home.style';
import HavePoint from './components/HavePoint';
import { EventUBtn, EventUList } from 'components';
import HomeListItem from './components/HomeListItem';
import attendance from 'assets/lotties/benefit_menu_attendance.json';
import mission from 'assets/lotties/benefit_menu_mission.json';
import invite from 'assets/lotties/benefit_menu_invite.json';
import magazine from 'assets/lotties/benefit_menu_megazine.json';
import point from 'assets/lotties/benefit_menu_point.json';
import reward from 'assets/lotties/benefit_menu_reward.json';

import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useEffect } from 'react';
import { useCheckSession } from '../../../queries/useMemberQuery';
import { PostMessageService } from 'services';
import { useModal, usePostMessage } from 'hooks';
import usePromotionQuery from 'queries/usePromotionQuery';
import dayjs from 'dayjs';
import AdBanner from 'components/ads/banner';
import { eventUColor } from 'constants/colors';
import Lottie from 'lottie-react';

export interface BenefitHomeMenuItem {
  description: { top: React.ReactNode; bottom: React.ReactNode };
  icon: React.ReactNode;
  onClick: () => void;
}

const Benefit = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent, getAdid } = usePostMessage(msgService);
  const { openConfirm } = useModal(msgService);
  const { refetch } = useCheckSession(false);
  const navigate = useCustomNavigate();
  const NEXT_PROMO_ID = 6;
  const { useGetPromotionInfo } = usePromotionQuery(NEXT_PROMO_ID);
  const promoInfo = useGetPromotionInfo();
  const isAfterNextPromo = dayjs().isAfter(dayjs.unix(promoInfo.data?.result?.applyStartDtm || 0));

  const handleClickOfferwall = async ({ provider }: { provider: 'greenp' | 'pincrux' }) => {
    logAnalyticsEvent({ eventName: 'click_offerwall_page' });

    // 오퍼월 오픈 시 session 체크
    try {
      await refetch();
    } catch (e) {
      return;
    }

    const result = await getAdid();

    if (!result.payload?.id) {
      const modalResult = await openConfirm({
        title: [{ content: '이벤트유 앱 활동 정보 수집' }],
        description: [
          { content: '충전소 내 포인트 적립을 위해\n사용자 추적 권한 허용이 필요합니다' },
          {
            content:
              '* 서비스 활동 정보 수집에 동의하지 않으면 일부 포인트 적립이 제한될 수 있습니다',
            color: eventUColor.red50,
          },
        ],
        btns: [
          { title: '무시하기', btnType: 'primaryOutline' },
          { title: '가이드 확인', btnType: 'primaryFilled' },
        ],
      });
      if (modalResult === 'pressConfirm') {
        return window.open('/guide/adidSetting');
      }
      if (modalResult === 'pressCancel') {
        return msgService.postMessage({ type: 'open-offerwall', payload: { provider } });
      }
    } else {
      msgService.postMessage({ type: 'open-offerwall', payload: { provider } });
    }
  };

  const hanndleClickInvite = () => {
    logAnalyticsEvent({ eventName: 'click_invite_promotion' });
    if (isAfterNextPromo) {
      navigate('/promotion/memberInvite/2508');
    } else {
      navigate('/promotion/memberInvite/2507');
    }
  };

  const menuList: BenefitHomeMenuItem[] = [
    {
      description: { top: '포인트 충전소', bottom: '포인트가 부족할땐 추가 적립!' },
      icon: (
        <S.LabelItemImg>
          <Lottie animationData={point} />
        </S.LabelItemImg>
      ),
      onClick: () => handleClickOfferwall({ provider: 'greenp' }),
    },
    {
      description: { top: '출석체크', bottom: '매주 연속 출석 도전!' },
      icon: (
        <S.LabelItemImg>
          <Lottie animationData={attendance} />
        </S.LabelItemImg>
      ),
      onClick: () => {
        logAnalyticsEvent({ eventName: 'click_attendance_page' });
        navigate('/benefit/attendance');
      },
    },
    {
      description: { top: '오늘의 미션', bottom: '미션 수행하고 포인트 받기' },
      icon: (
        <S.LabelItemImg>
          <Lottie animationData={mission} />
        </S.LabelItemImg>
      ),
      onClick: () => {
        logAnalyticsEvent({ eventName: 'click_mission_page' });
        navigate('/benefit/today-of-mission');
      },
    },
    {
      description: { top: '리워드 플러스', bottom: '포인트 리워드를 쌓아보세요' },
      icon: (
        <S.LabelItemImg>
          <Lottie animationData={reward} />
        </S.LabelItemImg>
      ),
      onClick: () => handleClickOfferwall({ provider: 'pincrux' }),
    },
    {
      description: {
        top: '친구초대',
        bottom: '🔥 𝟙𝟘𝟘% 경품 받아가세요!',
      },
      icon: (
        <S.LabelItemImg>
          <Lottie animationData={invite} />
        </S.LabelItemImg>
      ),
      onClick: hanndleClickInvite,
    },
    {
      description: { top: '매거진', bottom: '스토리 확인하고 포인트 받기' },
      icon: (
        <S.LabelItemImg>
          <Lottie animationData={magazine} />
        </S.LabelItemImg>
      ),
      onClick: () => navigate('/benefit/magazine'),
    },
  ];

  //firebase analytics 혜택탭 페이지 도달시
  useEffect(() => {
    logAnalyticsEvent({ eventName: 'view_benefit' });
  }, []);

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
        <HavePoint handleClickRechargeBtn={() => handleClickOfferwall({ provider: 'greenp' })} />
        <S.LuckyPrizeContainer>
          <S.LuckyPrizeInner>
            <S.LuckyPrizeDescContainer>
              <S.LuckyPrizeTitle>포인트로 응모하는</S.LuckyPrizeTitle>
              <S.LuckyPrizeSubTitle>행운경품</S.LuckyPrizeSubTitle>
            </S.LuckyPrizeDescContainer>
            <S.LuckyPrizeIcon />
          </S.LuckyPrizeInner>
          <EventUBtn
            onClick={() => {
              logAnalyticsEvent({ eventName: 'click_luckygift_page' });
              navigate('/benefit/drawing');
            }}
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
      <S.BannerContainer>
        <AdBanner
          placementCd="201020"
          sspVariant="banner"
          style={{ borderRadius: 20, overflow: 'hidden' }}
        />
      </S.BannerContainer>
    </S.BenefitContainer>
  );
};
export default Benefit;
