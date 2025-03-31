import * as S from './index.style';
import Footer from './component/Footer';
import Progress from './component/Progress';
import Description from './component/Description';
import FixedTop from './component/FixedTop';
import FixedBottom from './component/FixedBottom';
import BannerTop from './component/BannerTop';
import usePromotionQuery from 'queries/usePromotionQuery';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import dayjs from 'dayjs';

export interface Promotion1Props {
  promotionId: number;
  isLogin: boolean;
  isApplicationPeriod: boolean;
  isLoading?: boolean;
}

const Promotion1Page = () => {
  const promotionId = 1;
  const { useGetPromotionInfo } = usePromotionQuery(promotionId);
  const promotionInfo = useGetPromotionInfo();

  const isApplicationPeriod = (() => {
    if (promotionInfo.isLoading) {
      return false;
    }
    if (!promotionInfo.data) {
      return false;
    }
    const now = dayjs();
    const startDtm = dayjs.unix(promotionInfo.data?.result?.applyStartDtm);
    const endDtm = dayjs.unix(promotionInfo.data?.result?.applyEndDtm);
    if (now.isBefore(startDtm) || now.isAfter(endDtm)) {
      return false;
    }
    return true;
  })();

  const checkSession = useCheckSessionWithoutIntercept(true);
  const isLogin = !checkSession.isLoading && !checkSession.isError;

  const props: Promotion1Props = {
    promotionId,
    isLogin,
    isApplicationPeriod,
  };

  return (
    <>
      {!promotionInfo.isLoading && (
        <S.Container>
          <BannerTop />
          <S.Content>
            <Progress {...props} />
            <Description />
          </S.Content>
          <Footer />
          <FixedTop />
          <FixedBottom {...props} />
        </S.Container>
      )}
    </>
  );
};

export default Promotion1Page;
