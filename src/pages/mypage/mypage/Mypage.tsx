import MyEventTabs from './component/myEventTabs/MyEventTabs';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import { ReactComponent as ArrowRightIcon } from 'assets/icons/ico_arrow_right.svg';
import { useCheckSession } from '../../../queries/useMemberQuery';
import * as S from './Mypage.style';
import { useEffect, useState } from 'react';
import { InformationOfMemberClass } from '../memberClass/MemberClass';
import usePointQuery from '../../../queries/usePointQuery';
import { PostMessageService } from '../../../services';
import Cookies from 'js-cookie';
import dayjs from 'dayjs';
import { useCustomNavigate } from '../../../hooks/useCustomNavigate';
import { eventUColor } from '../../../constants/colors';

const Mypage = () => {
  const postMessageService = new PostMessageService();
  const navigate = useCustomNavigate();
  const goInterestBrandPrize = () => navigate('/mypage/interest-brand-prize');
  const { data, isSuccess, refetch } = useCheckSession(true);
  const goModifyProfile = () => {
    window.open('/mypage/profile');
    //navigate('/mypage/profile');
  };

  const goMemberClass = () => navigate('/mypage/member-class');
  // const goModifyProfile = () => to("/event");
  const { useGetInformationOfMemberClass, useGetCurrentHavePoint } = usePointQuery();
  const [userClass, setUserClass] = useState<InformationOfMemberClass>(
    new InformationOfMemberClass(0, []),
  );
  const { data: uc } = useGetInformationOfMemberClass();
  const { data: hp } = useGetCurrentHavePoint();

  useEffect(() => {
    if (uc) {
      setUserClass(
        new InformationOfMemberClass(uc.result.accumulatedPoint, uc.result.memberClasses),
      );
    }
  }, [uc]);

  useEffect(() => {
    const isOpenMarketing = Cookies.get('MarketingPushModal');
    if (data?.code === '000000' && !isOpenMarketing) {
      postMessageService.postMessage({ type: 'open-marketing-push', payload: {} });
      const expiresTimestamp = dayjs().add(1, 'day').set('hour', 0).set('minute', 0).toDate();
      Cookies.set('MarketingPushModal', 'Y', { expires: expiresTimestamp });
    }
  }, [data]);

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

  return (
    <S.Container>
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
          label="관심 브랜드/경품 목록 바로가기"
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
      <MyEventTabs />
    </S.Container>
  );
};

export default Mypage;
