import { useRoute } from 'hooks';
import MyEventTabs from './component/myEventTabs/MyEventTabs';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import { ReactComponent as PointIcon } from 'assets/icons/ico_currency_point.svg';
import { useCheckSession } from '../../../queries/useMemberQuery';
import * as S from './Mypage.style';
import { useEffect, useState } from 'react';
import { InformationOfMemberClass } from '../memberClass/MemberClass';
import usePointQuery from '../../../queries/usePointQuery';

const Mypage = () => {
  const navigate = useRoute();
  const goInterestBrandPrize = () => navigate({ pathname: 'interestBrandPrize' });
  const { data } = useCheckSession(true);
  const goModifyProfile = () => navigate({ pathname: 'userProfileEdit' });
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

  return (
    <S.Container>
      <S.ProfileContainer>
        <S.ProfileRow>
          <S.ProfileImg src={emptyProfile} srcSet={data?.result?.profileImgUrl} />
          <S.ProfileName>{data?.result?.nickname}</S.ProfileName>
          <S.ProfileBtn chiptype="outlined" label="프로필관리" onClick={goModifyProfile} />
        </S.ProfileRow>
        <S.ProfilePointWrapper>
          <S.ProfilePoint onClick={() => navigate({ pathname: 'pointHistory' })}>
            <S.ProfilePointLabel>보유포인트 &gt;</S.ProfilePointLabel>
            <S.ProfilePointNumber>
              <PointIcon /> {hp?.result?.point ? hp.result.point.toLocaleString() : 0}
            </S.ProfilePointNumber>
          </S.ProfilePoint>
          <S.ProfilePoint onClick={() => navigate({ pathname: 'userClass' })}>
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
