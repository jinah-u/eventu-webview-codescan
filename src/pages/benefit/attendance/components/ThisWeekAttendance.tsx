import { EventUBtn } from 'components';
import * as S from '../attendance.style';
import { PrimaryInteractionContainer } from '../../benefit.style';

interface ThisWeekAttendanceProps {
  attendanceCount?: number;
  attendanceClick?: () => void;
}
const ThisWeekAttendance = ({ attendanceCount = 0, attendanceClick }: ThisWeekAttendanceProps) => {
  return (
    <PrimaryInteractionContainer>
      <S.Attendance />
      <S.ThisWeekAttendanceText>
        금주 연속 출석 횟수 : <span className="number">{attendanceCount}</span> 회
      </S.ThisWeekAttendanceText>
      <EventUBtn
        buttontype="primaryFilled"
        fullWidth
        onClick={attendanceClick}
        disabled={attendanceCount >= 7}>
        출석하기
      </EventUBtn>
    </PrimaryInteractionContainer>
  );
};
export default ThisWeekAttendance;
