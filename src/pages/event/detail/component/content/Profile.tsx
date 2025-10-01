import { Container, styled } from '@mui/material';
import { UseQueryResult } from '@tanstack/react-query';
import { EventUTypography } from 'components';
import AspectRatioImage from 'components/image/AspectRatioImage';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useGetMemberProfile } from 'queries/useMemberQuery';
import { Event } from 'types';
import emptyProfile from 'assets/images/empty/empty_profile.png';
import { PostMessageService } from '../../../../../services';
import { usePostMessage } from '../../../../../hooks';

const S = {
  Containers: {
    Profile: styled(Container)`
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 0 20px !important;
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

  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const registerMemberId = eventDetail.data?.registerMemberId || 0;
  const memberProfile = useGetMemberProfile(registerMemberId);
  const isMemberWithdrawn = memberProfile.data?.code === '100110';

  const handleClickProfile = () => {
    if (eventDetail.isLoading || memberProfile.isLoading) return;

    logAnalyticsEvent({ eventName: 'click_user_profile' });

    const isMine = eventDetail.data?.isMineYn === 'Y';
    if (isMine || isMemberWithdrawn) return;

    const memberId = eventDetail.data?.registerMemberId;
    navigate(`/event/author/${memberId}`);
  };

  return (
    <>
      {!!eventDetail.data && !!memberProfile.data && (
        <S.Containers.Profile onClick={handleClickProfile}>
          <S.Wrappers.ProfileImage>
            <AspectRatioImage
              ratio={{ x: 1, y: 1 }}
              srcSet={memberProfile.data.result?.profileImgUrl || emptyProfile}
            />
          </S.Wrappers.ProfileImage>

          <EventUTypography typographyKey="body1M" colorKey="black90">
            {isMemberWithdrawn ? '탈퇴한 사용자' : memberProfile.data.result?.nickname}
          </EventUTypography>
        </S.Containers.Profile>
      )}
    </>
  );
};

export default Profile;
