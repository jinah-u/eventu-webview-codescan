import { Container, Skeleton, styled } from '@mui/material';
import { ReactComponent as UserProfileIcon } from 'assets/icons/ico_user_profile.svg';
import { EventUTypography } from 'components';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { useRoute } from 'hooks';
import { useNavigate } from 'react-router-dom';
import { useCustomNavigate } from '../../../../../hooks/useCustomNavigate';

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
  //const navigate = useRoute();
  const navigate = useCustomNavigate();

  const onClickProfileImage = () => {
    //alert(`navigate /author/${member?.memberId}`);
    /*navigate({
      pathname: 'eventAuthorProfile',
      option: {
        pathParams: { memberId: member?.memberId || 0 },
      },
    });*/

    navigate(`/event/author/${member?.memberId || 0}`);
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
        {isLoading && <Skeleton width={40} />}
      </EventUTypography>
    </S.Containers.Profile>
  );
};

export default Profile;
