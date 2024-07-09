import dayjs from 'dayjs';
import * as C from '../benefit.style';
import * as S from './attendance.style';
import ThisWeekAttendance from './components/ThisWeekAttendance';
import { ExplainFooter } from 'components';
import explainFooterText from 'assets/texts/explainFooterText.json';
import { useEffect, useState } from 'react';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';
import useAttendanceQuery from 'queries/useAttendanceQuery';
import { InformationOfAttendance } from '../../../services/benefitService';
import ContinualAttendance from './components/ContinualAttendance';
const Attendance = () => {
  const service = new PostMessageService();
  const { openTakePoint } = useModal(service);
  const [informationOfAttendance, setInformation] = useState<InformationOfAttendance>({
    attendanceCount: 0,
    attendanceToday: false,
    attendance3Days: false,
    attendance5Days: false,
    attendance7Days: false,
  });
  const { useGetInformationOfAttendance, useRequestTodayOfAttendance } = useAttendanceQuery();
  const { data } = useGetInformationOfAttendance();
  useEffect(() => {
    if (data?.result) {
      setInformation(data.result);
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
      await openTakePoint('attendance');
      setInformation(result);
    }
  };
  return (
    <C.Container>
      <C.HeadBox>
        <S.HeadTitle>매주 돌아오는 출석 이벤트</S.HeadTitle>
        <S.HeadDateRange>{dateRange()}</S.HeadDateRange>
      </C.HeadBox>
      <ThisWeekAttendance
        attendanceCount={informationOfAttendance.attendanceCount}
        isTodayCompleted={informationOfAttendance.attendanceToday}
        attendanceClick={handleAttendanceClick}
      />
      <ContinualAttendance
        informationOfAttendance={informationOfAttendance}
        handleModalOpen={openTakePoint}
      />
      <ExplainFooter
        title={explainFooterText['attendance'].title}
        contents={explainFooterText['attendance'].contents}
      />
    </C.Container>
  );
};
export default Attendance;
