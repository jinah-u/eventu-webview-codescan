import dayjs from 'dayjs';
import * as C from '../benefit.style';
import * as S from './attendance.style';
import ThisWeekAttendance from './components/ThisWeekAttendance';
import { ExplainFooter } from 'components';
import explainFooterText from 'assets/texts/explainFooterText.json';
import { useEffect } from 'react';
import { useModal, usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import useAttendanceQuery from 'queries/useAttendanceQuery';
import ContinualAttendance from './components/ContinualAttendance';
import { attendanceStore } from 'stores';
import attendanceBackground from '../../../assets/images/pages/benefit/attendance_bg.png';
import { styled } from '@mui/material';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';

const HeadBox = styled(C.HeadBox)`
  margin: 0;
  display: flex;
  flex-direction: column;
  text-align: center;
  background: center / cover no-repeat url(${attendanceBackground});
  min-height: 232px;
`;

const Attendance = () => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;

  const msgService = new PostMessageService();
  const { setUserProperty, logAnalyticsEvent } = usePostMessage(msgService);

  const service = new PostMessageService();
  const { openTakePoint } = useModal(service);
  const { informationOfAttendance, setAttendance } = attendanceStore(state => state);
  const { useGetInformationOfAttendance, useRequestTodayOfAttendance } = useAttendanceQuery();
  const { data, isLoading } = useGetInformationOfAttendance(dayjs().unix());

  useEffect(() => {
    if (!isLogin || !data?.result) return;

    setAttendance(data.result);
    setUserProperty({ key: 'consecutive_attendance_days', value: data.result.attendanceCount });
  }, [isLogin, data]);

  const { mutateAsync, isPending } = useRequestTodayOfAttendance();

  const dateRange = () => {
    const today = dayjs();
    const startDate = today.startOf('week').add(1, 'day').format('YY.MM.DD (ddd)');
    const endDate = today.endOf('week').add(1, 'day').format('YY.MM.DD (ddd)');
    return `${startDate} ~ ${endDate}`;
  };

  const handleAttendanceClick = async () => {
    if (informationOfAttendance.attendanceCount === 7 || isPending) return;
    logAnalyticsEvent({ eventName: 'click_attendance' });
    const { code, result } = await mutateAsync();
    if (code === '000000') {
      if (result) {
        setAttendance(result);
        if (result.history) {
          await openTakePoint('attendance', result.history[0].point);
        }
      }
    }
  };

  return (
    <>
      <HeadBox>
        <S.HeadTitle>매주 돌아오는 출석 이벤트</S.HeadTitle>
        <S.HeadDateRange>{dateRange()}</S.HeadDateRange>
        <ThisWeekAttendance
          attendanceCount={informationOfAttendance.attendanceCount}
          isTodayCompleted={informationOfAttendance.attendanceToday}
          attendanceClick={handleAttendanceClick}
          isLoading={isLoading}
        />
      </HeadBox>
      <C.Container>
        <ContinualAttendance handleModalOpen={openTakePoint} />
        <ExplainFooter
          title={explainFooterText['attendance'].title}
          contents={explainFooterText['attendance'].contents}
        />
      </C.Container>
    </>
  );
};
export default Attendance;
