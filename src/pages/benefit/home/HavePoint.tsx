import * as S from './home.style';
import usePointQuery from '../../../queries/usePointQuery';
import { useCheckSession } from '../../../queries/useMemberQuery';
const HavePoint = () => {
  useCheckSession(true);
  const { useGetCurrentHavePoint } = usePointQuery();
  const { data } = useGetCurrentHavePoint();
  return (
    <S.HavePointBox>
      <S.HavePointLabel>보유 포인트</S.HavePointLabel>
      <S.HavePointValue>
        {data && data.result.point ? data.result.point.toLocaleString() : 0}p
      </S.HavePointValue>
    </S.HavePointBox>
  );
};
export default HavePoint;
