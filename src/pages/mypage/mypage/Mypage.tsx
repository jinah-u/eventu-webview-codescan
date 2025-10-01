import MyEventTabs from './component/myEventTabs/MyEventTabs';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import { ReactComponent as ArrowRightIcon } from 'assets/icons/ico_arrow_right.svg';
import { useCheckSession } from '../../../queries/useMemberQuery';
import * as S from './Mypage.style';
import { useEffect, useRef, useState } from 'react';
import { InformationOfMemberClass } from '../memberClass/MemberClass';
import usePointQuery from '../../../queries/usePointQuery';
import { PostMessageService } from '../../../services';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import { eventUColor } from '../../../constants/colors';
import useEventQuery from 'queries/useEventQuery';
import { usePostMessage } from 'hooks';
import useWindowOpenNavigate from '../../../hooks/useWindowOpenNavigate.hook';
import memberStore from '../../../stores/member.store';
// import imgCoin from 'assets/images/pages/mypage/coin.png';
import AdBanner from 'components/ads/banner';
import reactQueryUtil from 'utils/reactQueryUtil';

const Mypage = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent, setUserProperties } = usePostMessage(msgService);

  const navigate = useCustomNavigate();
  const { openNavigate } = useWindowOpenNavigate();

  const { data, isSuccess, refetch } = useCheckSession(true);
  const { useGetInformationOfMemberClass, useGetCurrentHavePoint } = usePointQuery();
  const queryResult = useEventQuery.useMyEventListInfiniteQuery(1);
  const { data: uc } = useGetInformationOfMemberClass();
  const { data: hp } = useGetCurrentHavePoint();

  const { nickname, setMyProfile } = memberStore();
  const marketingModalShown = useRef(false);

  const [userClass, setUserClass] = useState<InformationOfMemberClass>(
    new InformationOfMemberClass(0, []),
  );
  const [activeTab, setActiveTab] = useState<number>(0);
  const [scrollFinished, setScrollFinished] = useState<boolean>(false);

  const listRef = useRef<HTMLDivElement>(null);

  // 스크롤 초기화
  useEffect(() => {
    const element = listRef.current;
    if (!element) return;
    setTimeout(() => {
      element.scrollIntoView({ behavior: 'auto' });
      element.scrollTop = 0;
      setScrollFinished(true);
    }, 100);

    return () => {
      setScrollFinished(false);
    };
  }, [listRef, activeTab]);

  useEffect(() => {
    if (isSuccess && data?.result) {
      setMyProfile({ nickname: data.result.nickname });
    }
  }, [isSuccess, data, setMyProfile]);

  useEffect(() => {
    if (uc) {
      setUserClass(
        new InformationOfMemberClass(uc.result.accumulatedPoint, uc.result.memberClasses),
      );
    }
  }, [uc]);

  useEffect(() => {
    // 탭 이동 시 infiniteQuery 페이지 초기화
    return () => {
      reactQueryUtil.resetInfiniteQueryPagination(['useMyEventInfiniteQuery', activeTab]);
    };
  }, [activeTab]);

  // 데이터 리프레시: 페이지가 다시 보일 때마다 실행
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refetch();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [refetch]);

  // 마케팅 모달: 최초 데이터 로드 성공 시 한 번만 실행
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && isSuccess && !marketingModalShown.current) {
        msgService.postMessage({
          type: 'open-marketing-push',
          payload: {
            title: '매일 혜택을 놓칠 수 있어요!',
            subTitle: '놓치면 아쉬운 신규 이벤트와 혜택을 푸시로 받아보세요',
          },
        });
        marketingModalShown.current = true;
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isSuccess, data, msgService]);

  //firebase analytics 마이탭 페이지 도달시
  useEffect(() => {
    const userProperties = {
      user_point_remained: hp?.result?.point,
      event_participate_count: queryResult?.data?.pages?.[0].pagination?.total,
      membership_tier: uc?.result?.memberClasses?.[0].memberClassCode,
    };
    setUserProperties({ properties: userProperties });
  }, [hp?.result?.point, queryResult?.data, uc?.result?.memberClasses]);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'view_mypage' });
  }, []);

  const goInterestBrandPrize = () => {
    logAnalyticsEvent({ eventName: 'click_wishreward_page' });
    navigate('/mypage/interest-brand-prize');
  };

  const goModifyProfile = () => {
    openNavigate('/mypage/profile');
  };

  const goMemberClass = () => {
    logAnalyticsEvent({ eventName: 'click_membershiptier_page' });
    navigate('/mypage/member-class');
  };

  const handleClickTab = (tabId: number) => {
    setActiveTab(tabId);
  };

  // const goEventHubPage = () => navigate('/eventHub');

  return (
    <S.Container ref={listRef}>
      <S.ProfileContainer>
        <S.ProfileCard>
          <S.ProfileSection>
            <S.ProfileRow>
              <S.ProfileImg src={emptyProfile} srcSet={data?.result?.profileImgUrl} />
              <S.ProfileName>{nickname}</S.ProfileName>
              <S.ProfileBtn label="수정" onClick={goModifyProfile} />
            </S.ProfileRow>
            <S.ProfilePointWrapper>
              <S.ProfilePoint
                onClick={() => {
                  logAnalyticsEvent({ eventName: 'click_mypoint_page' });
                  navigate('/mypage/point-history');
                }}>
                <div>
                  <S.ProfilePointLabel>보유포인트</S.ProfilePointLabel>
                  <S.ProfilePointNumber>
                    {hp?.result?.point ? hp.result.point.toLocaleString() : 0}p
                  </S.ProfilePointNumber>
                </div>
                <div>
                  <ArrowRightIcon
                    style={{
                      fontFamily: 'Noto Sans KR',
                      color: eventUColor.black60,
                      height: '12px',
                    }}
                  />
                </div>
              </S.ProfilePoint>
              <S.ProfileDivider />
              <S.ProfilePoint onClick={goMemberClass}>
                <div>
                  <S.ProfilePointLabel>나의 등급</S.ProfilePointLabel>
                  <S.ProfilePointNumber>
                    Lv.{userClass.getCurrentClass().memberClassCode}
                  </S.ProfilePointNumber>
                </div>
                <div>
                  <ArrowRightIcon
                    style={{
                      fontFamily: 'Noto Sans KR',
                      color: eventUColor.black60,
                      height: '12px',
                    }}
                  />
                </div>
              </S.ProfilePoint>
            </S.ProfilePointWrapper>
          </S.ProfileSection>
          <S.FavoriteBrandsSection>
            관심 브랜드/경품
            <S.KeywordBtn chiptype="filled3" label="보러가기" onClick={goInterestBrandPrize} />
          </S.FavoriteBrandsSection>
        </S.ProfileCard>
        <AdBanner placementCd="201016" style={{ borderRadius: 20, overflow: 'hidden' }} />
      </S.ProfileContainer>
      {scrollFinished && <MyEventTabs activeTab={activeTab} onTabChange={handleClickTab} />}
    </S.Container>
  );
};

export default Mypage;
