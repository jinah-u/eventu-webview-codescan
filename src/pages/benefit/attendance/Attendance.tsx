import dayjs from 'dayjs';
import * as C from '../benefit.style';
import * as S from './attendance.style';
import ThisWeekAttendance from './components/ThisWeekAttendance';
import { ExplainFooter } from 'components';
import explainFooterText from 'assets/texts/explainFooterText.json';
import { useEffect } from 'react';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';
import useAttendanceQuery from 'queries/useAttendanceQuery';
import ContinualAttendance from './components/ContinualAttendance';
import { attendanceStore } from 'stores';

const Attendance = () => {
  const service = new PostMessageService();
  const { openTakePoint } = useModal(service);
  const { informationOfAttendance, setAttendance } = attendanceStore(state => state);
  const { useGetInformationOfAttendance, useRequestTodayOfAttendance } = useAttendanceQuery();
  const { data } = useGetInformationOfAttendance();
  useEffect(() => {
    if (data?.result) {
      setAttendance(data.result);
    }
  }, [data]);
  const { mutateAsync } = useRequestTodayOfAttendance();
  const dateRange = () => {
    const today = dayjs();
    const startDate = today.startOf('week').add(1, 'day').format('YY.MM.DD (ddd)');
    const endDate = today.endOf('week').add(1, 'day').format('YY.MM.DD (ddd)');
    return `${startDate} ~ ${endDate}`;
  };
  const handleAttendanceClick = async () => {
    if (informationOfAttendance.attendanceCount === 7) return;
    const { code, result } = await mutateAsync();
    if (code === '000000') {
      setAttendance(result);
      await openTakePoint('attendance');
    }
  };
  return (
    <>
      <C.HeadBox>
        <S.HeadTitle>매주 돌아오는 출석 이벤트</S.HeadTitle>
        <S.HeadDateRange>{dateRange()}</S.HeadDateRange>
        <ThisWeekAttendance
          attendanceCount={informationOfAttendance.attendanceCount}
          isTodayCompleted={informationOfAttendance.attendanceToday}
          attendanceClick={handleAttendanceClick}
        />
      </C.HeadBox>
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
