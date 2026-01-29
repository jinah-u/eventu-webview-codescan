import * as S from '../home.style';
import usePointQuery from '../../../../queries/usePointQuery';
import { ReactComponent as PointIcon } from 'assets/icons/ico_benefit_point.svg';
import Lightning from 'assets/lotties/benefit_button_lightning.json';
import Coins from 'assets/lotties/benefit_purple_coins.json';
import Lottie from 'lottie-react';
import RollingNumber from './RollingNumber';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';

interface HavePointProps {
  handleClickRechargeBtn: () => void;
}

const HavePoint = ({ handleClickRechargeBtn }: HavePointProps) => {
  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;

  const { useGetCurrentHavePoint } = usePointQuery();
  const { data } = useGetCurrentHavePoint();

  return (
    <S.HavePointBox>
      <S.HavePoint>
        <S.HavePointLabel>보유포인트</S.HavePointLabel>
        <S.HavePointValue>
          {isLogin ? (
            <>
              <RollingNumber value={data?.result.point || 0} /> <PointIcon />
            </>
          ) : (
            '로그인이 필요해요'
          )}
        </S.HavePointValue>
      </S.HavePoint>

      <S.RechargeButtonLottieBox>
        <Lottie animationData={Coins} style={{ width: 66, height: 44 }} loop={false} />
        <S.RechargeButton onClick={handleClickRechargeBtn}>
          <Lottie animationData={Lightning} style={{ width: 16, height: 16 }} />
          무료 충전
        </S.RechargeButton>
      </S.RechargeButtonLottieBox>
    </S.HavePointBox>
  );
};
export default HavePoint;
