import { Container, Skeleton, styled } from '@mui/material';
import { ReactComponent as UserProfileIcon } from 'assets/icons/ico_user_profile.svg';
import { EventUTypography } from 'components';
import AspectRatioImage from 'components/image/AspectRatioImage';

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
      border-radius: 16px;
      overflow: hidden;
    `,
  },
};

interface ProfileProps {
  nickname?: string;
  profileImgUrl?: string;
  isLoading?: boolean;
  onClick?: () => unknown;
}
const Profile = ({ nickname, profileImgUrl, isLoading, onClick }: ProfileProps) => {
  return (
    <S.Containers.Profile onClick={onClick}>
      <S.Wrappers.ProfileImage>
        {!isLoading && profileImgUrl ? (
          <AspectRatioImage ratio={{ x: 1, y: 1 }} src={profileImgUrl} />
        ) : (
          <UserProfileIcon />
        )}
      </S.Wrappers.ProfileImage>
      <EventUTypography typographyKey="body1M" colorKey="black90">
        {!isLoading && nickname}
        {isLoading && <Skeleton width={40} />}
      </EventUTypography>
    </S.Containers.Profile>
  );
};

export default Profile;
