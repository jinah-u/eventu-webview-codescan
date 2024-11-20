import { InformationOfPointState } from 'services/pointService';
import * as S from '../PointHistory.style';

const SchedulePoints = ({
  extinctSchedulePoint,
  getSchedulePoint,
}: Pick<InformationOfPointState, 'getSchedulePoint' | 'extinctSchedulePoint'>) => {
  return (
    <S.SchedulePointContainer>
      <S.SchedulePointBox>
        <S.SchedulePointLabel>적립 예정</S.SchedulePointLabel>
        <S.SchedulePoint>{getSchedulePoint.toLocaleString()}p</S.SchedulePoint>
      </S.SchedulePointBox>
      <S.SchedulePointDivider />
      <S.SchedulePointBox>
        <S.SchedulePointLabel>이번 달 소멸예정</S.SchedulePointLabel>
        <S.SchedulePoint>{extinctSchedulePoint.toLocaleString()}p</S.SchedulePoint>
      </S.SchedulePointBox>
    </S.SchedulePointContainer>
  );
};
export default SchedulePoints;
