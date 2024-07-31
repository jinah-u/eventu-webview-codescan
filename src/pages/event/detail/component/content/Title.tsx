import { Container, Skeleton, styled } from '@mui/material';
import EventDetailHeartLottie from 'assets/lotties/EventDetailHeartLottie';
import { EventUTypography } from 'components';
import useEventQuery from 'queries/useEventQuery';
import { snackbarStore } from 'stores';
import { Event } from 'types/event';
import { dateTimeUtils } from 'utils';
import verifiedBadgeSrc from 'assets/images/pages/event/verified_badge.png';

const S = {
  Containers: {
    Title: styled(Container)`
      display: flex;
      flex-direction: column;
      gap: 12px;
    `,
    TitleLine1: styled(Container)`
      display: flex;
      justify-content: space-between;
    `,
    TitleLine2: styled(Container)``,
    TitleLine3: styled(Container)`
      display: flex;
      gap: 4px;
    `,
    Interests: styled(Container)`
      display: flex;
      gap: 4px;
      align-items: center;
    `,
  },
  Wrappers: {
    HeartIcon: styled('div')`
      display: inline-block;
      height: 20px;
      width: 20px;
    `,
    VerifiedBadgeIcon: styled('img')`
      height: 20px;
      width: 20px;
    `,
  },
  Dividers: {
    Vertical: styled('div')`
      height: 16px;
      border-right: 2px solid ${({ theme }) => theme.palette.black8.main};
      margin: 4px 4px;
    `,
  },
};

interface TitleProps {
  eventDetail?: Event.Response.Detail;
}
const Title = ({ eventDetail }: TitleProps) => {
  const isLoading = !eventDetail;
  const eventId = eventDetail?.eventId || 0;

  const { openToSnackbar } = snackbarStore();

  const interest = useEventQuery.useGetEventInterestQuery(eventId);
  const { mutateAsync: setInterest } = useEventQuery.useSetEventInterestQuery(eventId);

  const onClickInterest = async () => {
    const { interestYn } = interest.data!;

    if (interestYn === 'Y') {
      await setInterest(false);
    } else {
      await setInterest(true);
      openToSnackbar('관심 이벤트로 등록되었어요');
    }
  };

  return (
    <S.Containers.Title>
      <S.Containers.TitleLine1>
        <EventUTypography typographyKey="body2" colorKey="black90">
          {!isLoading && eventDetail.eventHost}
          {isLoading && <Skeleton width={40} />}
        </EventUTypography>
        <EventUTypography typographyKey="body2" colorKey="black90">
          <S.Containers.Interests>
            {interest.data && (
              <>
                <S.Wrappers.HeartIcon onClick={onClickInterest}>
                  <EventDetailHeartLottie isPressed={interest.data.interestYn === 'Y'} />
                </S.Wrappers.HeartIcon>
                {interest.data.interests}
              </>
            )}
            {!interest.data && <Skeleton width={40} />}
          </S.Containers.Interests>
        </EventUTypography>
      </S.Containers.TitleLine1>
      <S.Containers.TitleLine2>
        <EventUTypography typographyKey="heading3B" colorKey="black90">
          {!isLoading && eventDetail.eventNm}
          {isLoading && <Skeleton />}
        </EventUTypography>
      </S.Containers.TitleLine2>
      <S.Containers.TitleLine3>
        {!isLoading && eventDetail.verifyYn === 'Y' && (
          <>
            <S.Wrappers.VerifiedBadgeIcon src={verifiedBadgeSrc} />
            <EventUTypography typographyKey="body2" colorKey="brandBlue">
              인증
            </EventUTypography>
            <S.Dividers.Vertical />
          </>
        )}
        <EventUTypography typographyKey="body2" colorKey="black50">
          마감
        </EventUTypography>
        <EventUTypography typographyKey="body2" colorKey="black90">
          {!isLoading && dateTimeUtils.YYYYMMDD(eventDetail.eventEndDt)}
          {isLoading && <Skeleton width={40} />}
        </EventUTypography>
        <S.Dividers.Vertical />
        <EventUTypography typographyKey="body2" colorKey="black50">
          조회수
        </EventUTypography>
        <EventUTypography typographyKey="body2" colorKey="black90">
          {!isLoading && eventDetail.eventViews}
          {isLoading && <Skeleton width={40} />}
        </EventUTypography>
      </S.Containers.TitleLine3>
    </S.Containers.Title>
  );
};

export default Title;
