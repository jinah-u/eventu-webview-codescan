import { InformationOfPointState } from 'services/pointService';
import { ReactComponent as PointIcon } from 'assets/icons/icon_point_black.svg';
import * as S from '../PointHistory.style';

const SchedulePoints = ({
  extinctSchedulePoint,
  getSchedulePoint,
}: Pick<InformationOfPointState, 'getSchedulePoint' | 'extinctSchedulePoint'>) => {
  return (
    <S.SchedulePointContainer>
      <S.SchedulePointBox>
        <S.SchedulePointLabel>적립 예정</S.SchedulePointLabel>
        <S.SchedulePoint>
          <PointIcon />
          {getSchedulePoint.toLocaleString()}
        </S.SchedulePoint>
      </S.SchedulePointBox>
      <S.SchedulePointBox>
        <S.SchedulePointLabel>이번 달 소멸예정</S.SchedulePointLabel>
        <S.SchedulePoint>
          <PointIcon />
          {extinctSchedulePoint.toLocaleString()}
        </S.SchedulePoint>
      </S.SchedulePointBox>
    </S.SchedulePointContainer>
  );
};
export default SchedulePoints;
