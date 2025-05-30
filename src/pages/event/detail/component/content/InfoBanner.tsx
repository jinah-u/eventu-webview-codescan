import { styled } from '@mui/material';
import { EventUTypography } from 'components';
import { Event } from 'types';
import { dateTimeUtils, parserUtils } from 'utils';
import dayjs from 'dayjs';
import EventDetailFireLottie from 'assets/lotties/EventDetailFireLottie';
import { UseQueryResult } from '@tanstack/react-query';
import Tooltip from '../../../../../components/tooltips/Tooltip';

const S = {
  Wrappers: {
    InfoBanner: styled('div')`
      position: relative;
      height: 48px;
    `,
    FireIcon: styled('div')`
      width: 22px;
      height: 32px;
    `,
  },
  Containers: {
    InfoBanner: styled('div')`
      position: absolute;
      width: calc(100% - (20px + 20px));
      min-height: 56px;
      --webkit-transform: translateX(-50%);
      --moz-transform: translateX(-50%);
      --ms-transform: translateX(-50%);
      transform: translateX(-50%);
      top: -28px;
      left: 50%;
      display: flex;
      justify-content: center;
      gap: 12px;
      align-items: center;
      text-align: center;
      padding: 8px 24px;
      border-radius: 20px;
      box-shadow: 0px 0px 8px 0px #0000001a;
      background-color: ${({ theme }) => theme.palette.white.main};
    `,
    EndDayIndicator: styled('div')``,
    ApplicantCountIndicator: styled('div')`
      display: flex;
      gap: 8px;
    `,
  },
  Dividers: {
    Vertical: styled('div')`
      height: 24px;
      border-right: 2px solid ${({ theme }) => theme.palette.black8.main};
    `,
  },
  Icons: {
    Fire: EventDetailFireLottie,
  },
};

interface InfoBannerProps {
  eventDetail: UseQueryResult<Event.Response.Detail, Error>;
}
const InfoBanner = ({ eventDetail }: InfoBannerProps) => {
  const InfoBannerContent = () => {
    if (!eventDetail.data) {
      return <></>;
    }
    const eventEndDt = dayjs.unix(eventDetail.data.eventEndDt);
    const isOutdated = dateTimeUtils.calcDDay(eventEndDt) < 0;

    const dDayString = dateTimeUtils.eventEndDateCalculation(eventEndDt);
    const applicantsString = parserUtils.toLimitedString(
      eventDetail.data.eventApplicants,
      999,
      '+',
    );

    return (
      <>
        <S.Containers.EndDayIndicator>
          <EventUTypography
            // D-day format인 경우 heading2B, 한글인 경우 heading3B
            typographyKey={dDayString.startsWith('D') ? 'heading2B' : 'heading3B'}
            colorKey={!isOutdated ? 'brand50' : 'black40'}>
            {dDayString}
          </EventUTypography>
        </S.Containers.EndDayIndicator>
        <S.Dividers.Vertical />
        <S.Containers.ApplicantCountIndicator>
          <S.Wrappers.FireIcon>
            <S.Icons.Fire />
          </S.Wrappers.FireIcon>
          <div style={{ display: 'flex', gap: 4 }}>
            <EventUTypography typographyKey="heading3B" colorKey="brand50">
              {applicantsString}명
            </EventUTypography>
            <EventUTypography typographyKey="heading3B" colorKey="black100">
              참여{!isOutdated && '중'}
            </EventUTypography>
          </div>
        </S.Containers.ApplicantCountIndicator>
      </>
    );
  };

  return (
    <S.Wrappers.InfoBanner>
      <S.Containers.InfoBanner>
        <Tooltip
          top="-41px"
          left="40%"
          message="지금 이벤트U 회원은"
          expireType="midnight"
          tooltipType="event-detail-tooltip"
        />
        <InfoBannerContent />
      </S.Containers.InfoBanner>
    </S.Wrappers.InfoBanner>
  );
};

export default InfoBanner;
