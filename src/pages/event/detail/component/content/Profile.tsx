import { Container, Skeleton, styled } from '@mui/material';
import { ReactComponent as UserProfileIcon } from 'assets/icons/ico_user_profile.svg';
import { EventUTypography } from 'components';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { useNavigate } from 'react-router-dom';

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
    `,
  },
};

interface ProfileProps {
  member?: {
    memberId: number;
    profileImageUrl: string;
    profileName: string;
  };
  isLoading?: boolean;
}
const Profile = ({ member, isLoading }: ProfileProps) => {
  const navigate = useNavigate();

  const onClickProfileImage = () => {
    navigate('/member/' + member?.memberId);
  };

  return (
    <S.Containers.Profile>
      <S.Wrappers.ProfileImage onClick={onClickProfileImage}>
        {!isLoading && member?.profileImageUrl ? (
          <AspectRatioImage
            ratio={{ x: 1, y: 1 }}
            src={member.profileImageUrl}
            style={{ borderRadius: 16 }}
          />
        ) : (
          <UserProfileIcon />
        )}
      </S.Wrappers.ProfileImage>
      <EventUTypography typographyKey="body1M" colorKey="black90">
        {!isLoading && member?.profileName}
        {isLoading && <Skeleton />}
      </EventUTypography>
    </S.Containers.Profile>
  );
};

export default Profile;
