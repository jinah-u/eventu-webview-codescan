import { EventUBtn } from 'components';
import * as S from '../attendance.style';
import { PrimaryInteractionContainer } from '../../benefit.style';
import { styled } from '@mui/material';

interface ThisWeekAttendanceProps {
  attendanceCount?: number;
  isTodayCompleted?: boolean;
  attendanceClick?: () => void;
  isLoading?: boolean;
}

const Container = styled(PrimaryInteractionContainer)`
  padding: 0 0 10px 0;
  min-height: 260px;
  justify-content: flex-end;
`;

const ButtonWrapper = styled('div')`
  padding: 0 20px 0 20px;
  width: 100%;
`;

const ThisWeekAttendance = ({
  attendanceCount = 0,
  isTodayCompleted = true,
  attendanceClick,
  isLoading = true,
}: ThisWeekAttendanceProps) => {
  return (
    <Container>
      <S.ThisWeekAttendanceText>
        금주 연속 출석 횟수 : <span className="number">{attendanceCount}</span> 회
      </S.ThisWeekAttendanceText>
      <ButtonWrapper>
        <EventUBtn
          buttontype="primaryFilled"
          fullWidth
          onClick={attendanceClick}
          disabled={isTodayCompleted}>
          {isLoading ? '출석하기' : isTodayCompleted ? '출석완료' : '출석하기'}
        </EventUBtn>
      </ButtonWrapper>
    </Container>
  );
};
export default ThisWeekAttendance;
