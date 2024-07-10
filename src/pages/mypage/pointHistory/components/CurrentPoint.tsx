import * as S from '../PointHistory.style';
import { ReactComponent as PointIcon } from 'assets/icons/icon_point_black.svg';

interface CurrentPointProps {
  havePoint: number;
}
const CurrentPoint = ({ havePoint }: CurrentPointProps) => {
  return (
    <S.CurrentPointContainer>
      <S.Label>현재 포인트</S.Label>
      <S.PointBox>
        <PointIcon />
        <S.Point>{havePoint.toLocaleString()}</S.Point>
      </S.PointBox>
    </S.CurrentPointContainer>
  );
};
export default CurrentPoint;
