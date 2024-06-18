import dayjs from 'dayjs';
import * as C from '../benefit.style';
import * as S from './attendance.style';
import ThisWeekAttendance from './components/ThisWeekAttendance';
import { ExplainFooter } from 'components';
import explainFooterText from 'assets/texts/explainFooterText.json';
import ContinualAttendance from './components/ContinualAttendance';
import { useState } from 'react';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';
const Attendance = () => {
  const service = new PostMessageService();
  const { openTakePoint } = useModal(service);
  const [attendanceCount, setAttendanceCount] = useState(0);
  const dateRange = () => {
    const today = dayjs();
    const startDate = today.startOf('week').add(1, 'day').format('YY.MM.DD (ddd)');
    const endDate = today.endOf('week').add(1, 'day').format('YY.MM.DD (ddd)');
    return `${startDate} ~ ${endDate}`;
  };
  const handleAttendanceClick = async () => {
    // TODO: 출석하기 API 호출
    await openTakePoint('attendance');
    if (attendanceCount === 7) return;
    setAttendanceCount(prev => prev + 1);
  };
  return (
    <C.Container>
      <C.HeadBox>
        <S.HeadTitle>매주 돌아오는 출석 이벤트</S.HeadTitle>
        <S.HeadDateRange>{dateRange()}</S.HeadDateRange>
      </C.HeadBox>
      <ThisWeekAttendance
        attendanceCount={attendanceCount}
        attendanceClick={handleAttendanceClick}
      />
      <ContinualAttendance attendanceCount={attendanceCount} handleModalOpen={openTakePoint} />
      <ExplainFooter
        title={explainFooterText['attendance'].title}
        contents={explainFooterText['attendance'].contents}
      />
    </C.Container>
  );
};
export default Attendance;
