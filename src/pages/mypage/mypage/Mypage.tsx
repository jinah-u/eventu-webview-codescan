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

const Mypage = () => {
  const navigate = useCustomNavigate();

  const { data, isSuccess, refetch } = useCheckSession(true);
  const { useGetInformationOfMemberClass, useGetCurrentHavePoint } = usePointQuery();
  const { data: uc } = useGetInformationOfMemberClass();
  const { data: hp } = useGetCurrentHavePoint();

  const [userClass, setUserClass] = useState<InformationOfMemberClass>(
    new InformationOfMemberClass(0, []),
  );
  const [activeTab, setActiveTab] = useState<number>(0);

  const listRef = useRef<HTMLDivElement>(null);

  // 스크롤 초기화
  useEffect(() => {
    if (listRef.current) listRef.current.scrollIntoView();
  }, [listRef, activeTab]);

  useEffect(() => {
    if (uc) {
      setUserClass(
        new InformationOfMemberClass(uc.result.accumulatedPoint, uc.result.memberClasses),
      );
    }
  }, [uc]);

  useEffect(() => {
    if (isSuccess) {
      const postMessageService = new PostMessageService();
      postMessageService.postMessage({
        type: 'open-marketing-push',
        payload: {
          title: '매일 혜택을 놓칠 수 있어요!',
          subTitle: '놓치면 아쉬운 신규 이벤트와 혜택을 푸시로 받아보세요',
        },
      });
    }
  }, [isSuccess]);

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
  }, []);

  const goInterestBrandPrize = () => navigate('/mypage/interest-brand-prize');

  const goModifyProfile = () => {
    window.open('/mypage/profile');
  };

  const goMemberClass = () => navigate('/mypage/member-class');

  return (
    <S.Container ref={listRef}>
      <S.ProfileContainer>
        <S.ProfileRow>
          <S.ProfileImg src={emptyProfile} srcSet={data?.result?.profileImgUrl} />
          <S.ProfileName>{data?.result?.nickname}</S.ProfileName>
          <S.ProfileBtn chiptype="outlined" label="프로필 관리" onClick={goModifyProfile} />
        </S.ProfileRow>
        <S.ProfilePointWrapper>
          <S.ProfilePoint onClick={() => navigate('/mypage/point-history')}>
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
        <S.KeywordBtn
          chiptype="outlined"
          label="관심 브랜드/경품 보러가기"
          icon={
            <ArrowRightIcon
              style={{
                fontFamily: 'Noto Sans KR',
                color: eventUColor.black60,
                height: '12px',
              }}
            />
          }
          onClick={goInterestBrandPrize}
        />
      </S.ProfileContainer>
      <MyEventTabs activeTab={activeTab} setActiveTab={setActiveTab} />
    </S.Container>
  );
};

export default Mypage;
