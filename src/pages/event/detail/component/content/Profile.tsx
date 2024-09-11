import { Container, styled } from '@mui/material';
import { UseQueryResult } from '@tanstack/react-query';
import { EventUTypography } from 'components';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useGetMemberProfile } from 'queries/useMemberQuery';
import { Event } from 'types/event';
import emptyProfile from 'assets/images/empty/empty_profile.png';

const S = {
  Containers: {
    Profile: styled(Container)`
      display: flex;
      align-items: center;
      gap: 12px;
    `,
  },
  Wrappers: {
    ProfileImage: styled('div')(({ theme }) => ({
      border: `1px solid ${theme.palette.black10.main}`,
      width: 40,
      height: 40,
      borderRadius: 20,
      overflow: 'hidden',
      isolation: 'isolate', // for ios
    })),
  },
};

interface ProfileProps {
  eventDetail: UseQueryResult<Event.Response.Detail, Error>;
}
const Profile = ({ eventDetail }: ProfileProps) => {
  const navigate = useCustomNavigate();

  const registerMemberId = eventDetail.data?.registerMemberId || 0;
  const memberProfile = useGetMemberProfile(registerMemberId);

  const nickname =
    memberProfile.data?.code === '100101' ? '탈퇴한 사용자' : memberProfile.data?.result?.nickname;

  const handleClickProfile = () => {
    if (eventDetail.isLoading || memberProfile.isLoading) return;

    const isMine = eventDetail.data?.isMineYn === 'Y';
    const isInvalidMember = memberProfile.data?.code === '100101';
    if (isMine || isInvalidMember) return;

    const memberId = eventDetail.data?.registerMemberId;
    navigate(`/event/author/${memberId}`);
  };

  return (
    <>
      {!!eventDetail.data && !!memberProfile.data && (
        <S.Containers.Profile onClick={handleClickProfile}>
          {memberProfile.data.result && (
            <S.Wrappers.ProfileImage>
              <AspectRatioImage
                ratio={{ x: 1, y: 1 }}
                src={emptyProfile}
                srcSet={memberProfile.data.result?.profileImgUrl}
              />
            </S.Wrappers.ProfileImage>
          )}
          <EventUTypography typographyKey="body1M" colorKey="black90">
            {nickname}
          </EventUTypography>
        </S.Containers.Profile>
      )}
    </>
  );
};

export default Profile;
