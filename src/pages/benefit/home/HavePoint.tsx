import { useState } from 'react';
import * as S from './home.style';
import { ReactComponent as PointIcon } from 'assets/icons/icon_point_black.svg';
const HavePoint = () => {
  const [point, setPoint] = useState<number>(1400);
  return (
    <S.HavePointBox>
      <S.HavePointLabel>보유 포인트</S.HavePointLabel>
      <S.HavePointValue>
        <PointIcon /> {point.toLocaleString()}
      </S.HavePointValue>
    </S.HavePointBox>
  );
};
export default HavePoint;
