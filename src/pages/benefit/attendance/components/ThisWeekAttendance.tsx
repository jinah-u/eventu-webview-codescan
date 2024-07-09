import { EventUBtn } from 'components';
import * as S from '../attendance.style';
import { PrimaryInteractionContainer } from '../../benefit.style';
import attendance from 'assets/images/pages/benefit/this_week_attendance.png';

interface ThisWeekAttendanceProps {
  attendanceCount?: number;
  isTodayCompleted?: boolean;
  attendanceClick?: () => void;
}
const ThisWeekAttendance = ({
  attendanceCount = 0,
  isTodayCompleted = false,
  attendanceClick,
}: ThisWeekAttendanceProps) => {
  return (
    <PrimaryInteractionContainer>
      <S.Img src={attendance} />
      <S.ThisWeekAttendanceText>
        금주 연속 출석 횟수 : <span className="number">{attendanceCount}</span> 회
      </S.ThisWeekAttendanceText>
      <EventUBtn
        buttontype="primaryFilled"
        fullWidth
        onClick={attendanceClick}
        disabled={isTodayCompleted}>
        출석하기
      </EventUBtn>
    </PrimaryInteractionContainer>
  );
};
export default ThisWeekAttendance;
