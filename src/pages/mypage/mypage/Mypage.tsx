import MyEventTabs from './component/myEventTabs/MyEventTabs';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import { ReactComponent as PointIcon } from 'assets/icons/ico_currency_point.svg';
import { useCheckSession } from '../../../queries/useMemberQuery';
import * as S from './Mypage.style';
import { useEffect, useState } from 'react';
import { InformationOfMemberClass } from '../memberClass/MemberClass';
import usePointQuery from '../../../queries/usePointQuery';
import { useNavigate } from 'react-router-dom';
import { PostMessageService } from '../../../services';
import Cookies from 'js-cookie';
import dayjs from 'dayjs';

const postMessageService = new PostMessageService();

const Mypage = () => {
  const navigate = useNavigate();
  //const navigate = useRoute();
  const goInterestBrandPrize = () => navigate('/mypage/interest-brand-prize');
  const { data, isSuccess } = useCheckSession(true);
  const goModifyProfile = () => navigate('/mypage/profile');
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

  return (
    <S.Container>
      <S.ProfileContainer>
        <S.ProfileRow>
          <S.ProfileImg src={emptyProfile} srcSet={data?.result?.profileImgUrl} />
          <S.ProfileName>{data?.result?.nickname}</S.ProfileName>
          <S.ProfileBtn chiptype="outlined" label="프로필관리" onClick={goModifyProfile} />
        </S.ProfileRow>
        <S.ProfilePointWrapper>
          <S.ProfilePoint onClick={() => navigate({ pathname: 'point-history' })}>
            <S.ProfilePointLabel>보유포인트 &gt;</S.ProfilePointLabel>
            <S.ProfilePointNumber>
              <PointIcon /> {hp?.result?.point ? hp.result.point.toLocaleString() : 0}
            </S.ProfilePointNumber>
          </S.ProfilePoint>
          <S.ProfilePoint onClick={goMemberClass}>
            <S.ProfilePointLabel>나의 등급 &gt;</S.ProfilePointLabel>
            <S.ProfilePointNumber>
              Lv.{userClass.getCurrentClass().memberClassCode}
            </S.ProfilePointNumber>
          </S.ProfilePoint>
        </S.ProfilePointWrapper>
        <S.KeywordBtn
          chiptype="outlined"
          label="관심 브랜드/경품 목록 바로가기"
          onClick={goInterestBrandPrize}
        />
      </S.ProfileContainer>
      <MyEventTabs />
    </S.Container>
  );
};

export default Mypage;
