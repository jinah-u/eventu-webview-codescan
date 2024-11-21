import * as S from '../PointHistory.style';

interface CurrentPointProps {
  havePoint: number;
}
const CurrentPoint = ({ havePoint }: CurrentPointProps) => {
  return (
    <S.CurrentPointContainer>
      <S.Label>보유포인트</S.Label>
      <S.PointBox>
        <S.Point>{havePoint.toLocaleString()}p</S.Point>
      </S.PointBox>
    </S.CurrentPointContainer>
  );
};
export default CurrentPoint;
