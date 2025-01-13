import { Container, styled } from '@mui/material';
import HeartLottie from 'assets/lotties/HeartLottie';
import { EventUTypography } from 'components';
import useEventQuery from 'queries/useEventQuery';
import { snackbarStore } from 'stores';
import Event from 'types/event';
import { dateTimeUtils, parserUtils } from 'utils';
import verifiedBadgeSrc from 'assets/images/pages/event/verified_badge.png';
import { UseQueryResult } from '@tanstack/react-query';
import { useState } from 'react';
import { HeartIcon } from 'assets/icons/HeartIcon';
import { useThrottle } from 'hooks/useThrottle';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

const S = {
  Containers: {
    Title: styled(Container)`
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 0 20px !important;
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
    Interest: styled(Container)`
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
      margin-top: 2px;
    `,
    VerifiedBadgeIcon: styled('img')`
      height: 20px;
      width: 20px;
    `,
    EventNm: styled('div')(({ theme }) => ({
      ...theme.typography.heading3B,
      color: theme.palette.black90.main,
      // for ellipsis
      display: '-webkit-box',
      wordBreak: 'break-word',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
    })),
  },
  Dividers: {
    Vertical: styled('div')`
      height: 16px;
      border-right: 2px solid ${({ theme }) => theme.palette.black8.main};
      margin: 4px 4px;
    `,
  },
  Texts: {
    InterestCount: styled('span')(({ theme }) => ({ ...theme.typography.body2, lineHeight: 0 })),
  },
};

interface TitleProps {
  eventDetail: UseQueryResult<Event.Response.Detail, Error>;
}
const Title = ({ eventDetail }: TitleProps) => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const eventId = eventDetail.data?.eventId || 0;
  const { openToSnackbar } = snackbarStore();
  const [shouldShowLottie, setShouldShowLottie] = useState<boolean>(false);
  const throttle = useThrottle();

  const interest = useEventQuery.useGetEventInterestQuery(eventId);
  const { mutateAsync: setInterest } = useEventQuery.useSetEventInterestQuery(eventId);

  const onClickInterest = throttle(() => {
    const { interestYn } = interest.data!;
    setShouldShowLottie(true);

    interestYn === 'Y'
      ? setInterest(false)
      : setInterest(true).then(() => {
          //firebase analytics 이벤트 상세정보에서 [관심표시] (하트)버튼 클릭시
          logAnalyticsEvent({
            eventName: 'event_click_interest',
            params: { event: eventDetail?.data?.eventNm },
          });

          openToSnackbar('관심 이벤트로 등록되었어요');
        });
  }, 500);

  return (
    <S.Containers.Title>
      {!!eventDetail.data && !!interest.data && (
        <>
          <S.Containers.TitleLine1>
            <EventUTypography typographyKey="body2" colorKey="black90">
              주최사: {eventDetail.data.eventHost}
            </EventUTypography>
            <EventUTypography typographyKey="body2" colorKey="black90">
              <S.Containers.Interest>
                <S.Wrappers.HeartIcon onClick={onClickInterest}>
                  {shouldShowLottie ? (
                    <HeartLottie filled={interest.data.interestYn === 'Y'} />
                  ) : (
                    <HeartIcon filled={interest.data.interestYn === 'Y'} />
                  )}
                </S.Wrappers.HeartIcon>
                <S.Texts.InterestCount>
                  {parserUtils.toKiloString(eventDetail.data.eventInterests)}
                </S.Texts.InterestCount>
              </S.Containers.Interest>
            </EventUTypography>
          </S.Containers.TitleLine1>
          <S.Containers.TitleLine2>
            <EventUTypography typographyKey="heading3B" colorKey="black90">
              <S.Wrappers.EventNm>{eventDetail.data.eventNm}</S.Wrappers.EventNm>
            </EventUTypography>
          </S.Containers.TitleLine2>
          <S.Containers.TitleLine3>
            {eventDetail.data.verifyYn === 'Y' && (
              <>
                <S.Wrappers.VerifiedBadgeIcon src={verifiedBadgeSrc} />
                <EventUTypography typographyKey="body2" colorKey="brandBlue">
                  인증
                </EventUTypography>
              </>
            )}
            <EventUTypography typographyKey="body2" colorKey="black50">
              마감 {dateTimeUtils.YYYYMMDD(eventDetail.data.eventEndDt)}
            </EventUTypography>
            <span style={{ width: '12px' }}></span> {/*FIXME :: CSS*/}
            <EventUTypography typographyKey="body2" colorKey="black50">
              조회수 {eventDetail.data.eventViews}
            </EventUTypography>
          </S.Containers.TitleLine3>
        </>
      )}
    </S.Containers.Title>
  );
};

export default Title;
