import * as S from './Author.style';
import emptyProfile from 'assets/images/empty/empty_profile.png';

const AuthorProfile = () => {
  return (
    <S.Container>
      <S.ProfileContainer>
        <S.ProfileRow>
          <S.ProfileImg src={emptyProfile} />
          <S.ProfileName>여의도백화점</S.ProfileName>
        </S.ProfileRow>
      </S.ProfileContainer>
      <S.EventContainer>작성이벤트</S.EventContainer>
    </S.Container>
  );
};

export default AuthorProfile;
