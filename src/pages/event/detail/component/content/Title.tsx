import { Container, Skeleton, styled } from '@mui/material';
import EventDetailHeartLottie from 'assets/lotties/EventDetailHeartLottie';
import { EventUTypography } from 'components';
import { useState } from 'react';
import { snackbarStore } from 'stores';
import { Event } from 'types/event';
import { dateTimeUtils } from 'utils';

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
  eventDetail?: Event.Response.Detail | null;
  isLoading?: boolean;
}
const Title = ({ eventDetail, isLoading }: TitleProps) => {
  const eventHost = eventDetail?.eventHost || '';
  const eventInterests = eventDetail?.eventInterests || 0;
  const eventNm = eventDetail?.eventNm || '';
  const eventEndDt = eventDetail?.eventEndDt ? dateTimeUtils.YYYYMMDD(eventDetail.eventEndDt) : '';
  const eventViews = eventDetail?.eventViews || 0;

  const { openToSnackbar } = snackbarStore();

  const [isInterest, setIsInterest] = useState(false);
  const onClickInterest = () => {
    if (!isInterest) {
      openToSnackbar('관심 이벤트로 등록되었어요');
    }
    setIsInterest(!isInterest);
  };

  return (
    <S.Containers.Title>
      <S.Containers.TitleLine1>
        <EventUTypography typographyKey="body2" colorKey="black90">
          {!isLoading && eventHost}
          {isLoading && <Skeleton width={40} />}
        </EventUTypography>
        <EventUTypography typographyKey="body2" colorKey="black90">
          <S.Containers.Interests>
            <S.Wrappers.HeartIcon onClick={onClickInterest}>
              <EventDetailHeartLottie isPressed={isInterest} />
            </S.Wrappers.HeartIcon>
            {!isLoading && eventInterests}
            {isLoading && <Skeleton width={40} />}
          </S.Containers.Interests>
        </EventUTypography>
      </S.Containers.TitleLine1>
      <S.Containers.TitleLine2>
        <EventUTypography typographyKey="heading3B" colorKey="black90">
          {!isLoading && eventNm}
          {isLoading && <Skeleton />}
        </EventUTypography>
      </S.Containers.TitleLine2>
      <S.Containers.TitleLine3>
        <EventUTypography typographyKey="body2" colorKey="black50">
          마감
        </EventUTypography>
        <EventUTypography typographyKey="body2" colorKey="black90">
          {!isLoading && eventEndDt}
          {isLoading && <Skeleton width={40} />}
        </EventUTypography>
        <S.Dividers.Vertical />
        <EventUTypography typographyKey="body2" colorKey="black50">
          조회수
        </EventUTypography>
        <EventUTypography typographyKey="body2" colorKey="black90">
          {!isLoading && eventViews}
          {isLoading && <Skeleton width={40} />}
        </EventUTypography>
      </S.Containers.TitleLine3>
    </S.Containers.Title>
  );
};

export default Title;
