import * as S from './Author.style';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import { useGetMemberProfile } from '../../../queries/useMemberQuery';
import { useParams, useSearchParams } from 'react-router-dom';
import { useRoute } from '../../../hooks';

const AuthorProfile = () => {
  const params = useParams();
  const navigate = useRoute();
  const memberId = Number(params.memberId);
  const { data } = useGetMemberProfile(memberId);

  return (
    <S.Container>
      <S.ProfileContainer>
        <S.ProfileRow>
          <S.ProfileImg src={emptyProfile} srcSet={data?.result.profileImgUrl} />
          <S.ProfileName>{data?.result.nickname}</S.ProfileName>
        </S.ProfileRow>
      </S.ProfileContainer>
      <S.EventContainer>작성이벤트</S.EventContainer>
    </S.Container>
  );
};

export default AuthorProfile;
