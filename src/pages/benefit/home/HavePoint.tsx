import * as S from './home.style';
import { ReactComponent as PointIcon } from 'assets/icons/icon_point_black.svg';
import usePointQuery from '../../../queries/usePointQuery';
const HavePoint = () => {
  const { useGetCurrentHavePoint } = usePointQuery();
  const { data } = useGetCurrentHavePoint();
  return (
    <S.HavePointBox>
      <S.HavePointLabel>보유 포인트</S.HavePointLabel>
      <S.HavePointValue>
        <PointIcon /> {data && data.result.point ? data.result.point.toLocaleString() : 0}
      </S.HavePointValue>
    </S.HavePointBox>
  );
};
export default HavePoint;
