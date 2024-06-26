import { useRoute } from 'hooks';
import MyEventTabs from './component/myEventTabs/MyEventTabs';
import sampleImg from 'assets/images/temp/profile_sample.png';
import { ReactComponent as PointIcon } from 'assets/icons/ico_currency_point.svg';
import { useCheckSession } from '../../../queries/useMemberQuery';
import * as S from './Mypage.style';

const Mypage = () => {
  const navigate = useRoute();
  const goInterestBrandPrize = () => navigate({ pathname: 'interestBrandPrize' });
  const { data } = useCheckSession(true);
  return (
    <S.Container>
      {data && (
        <S.ProfileContainer>
          <S.ProfileRow>
            <S.ProfileImg src={sampleImg} />
            <S.ProfileName>{data.result?.nickname}</S.ProfileName>
            <S.ProfileBtn chiptype="outlined" label="프로필관리" />
          </S.ProfileRow>
          <S.ProfilePointWrapper>
            <S.ProfilePoint>
              <S.ProfilePointLabel>보유포인트 &gt;</S.ProfilePointLabel>
              <S.ProfilePointNumber>
                <PointIcon /> 1,400
              </S.ProfilePointNumber>
            </S.ProfilePoint>
            <S.ProfilePoint>
              <S.ProfilePointLabel>나의 등급 &gt;</S.ProfilePointLabel>
              <S.ProfilePointNumber>Lv.9</S.ProfilePointNumber>
            </S.ProfilePoint>
          </S.ProfilePointWrapper>
          <S.KeywordBtn
            chiptype="outlined"
            label="관심 브랜드/경품 목록 바로가기"
            onClick={goInterestBrandPrize}
          />
        </S.ProfileContainer>
      )}
      <MyEventTabs />
    </S.Container>
  );
};

export default Mypage;
