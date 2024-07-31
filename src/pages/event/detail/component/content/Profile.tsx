import { Container, Skeleton, styled } from '@mui/material';
import { ReactComponent as UserProfileIcon } from 'assets/icons/ico_user_profile.svg';
import { EventUTypography } from 'components';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { useCustomNavigate } from '../../../../../hooks/useCustomNavigate';
import { MemberProfile } from 'types/member';

const S = {
  Containers: {
    Profile: styled(Container)`
      display: flex;
      align-items: center;
      gap: 12px;
    `,
  },
  Wrappers: {
    ProfileImage: styled('div')`
      width: 40px;
      height: 40px;
      border: 16px;
      overflow: hidden;
    `,
  },
};

interface ProfileProps {
  member?: MemberProfile;
  memberId?: number;
  isMineYn?: 'Y' | 'N';
}
const Profile = ({ member, memberId, isMineYn }: ProfileProps) => {
  const navigate = useCustomNavigate();

  const onClickProfileImage = () => {
    isMineYn === 'Y' ? navigate(`/mypage`) : navigate(`/event/author/${memberId || 0}`);
  };

  const isLoading = !member || !memberId;

  return (
    <S.Containers.Profile>
      <S.Wrappers.ProfileImage onClick={onClickProfileImage}>
        {!isLoading && member.profileImgUrl ? (
          <AspectRatioImage ratio={{ x: 1, y: 1 }} src={member.profileImgUrl} />
        ) : (
          <UserProfileIcon />
        )}
      </S.Wrappers.ProfileImage>
      <EventUTypography typographyKey="body1M" colorKey="black90">
        {!isLoading && member.nickname}
        {isLoading && <Skeleton width={40} />}
      </EventUTypography>
    </S.Containers.Profile>
  );
};

export default Profile;
