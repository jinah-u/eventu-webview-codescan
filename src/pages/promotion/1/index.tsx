import * as S from './index.style';
import Footer from './component/Footer';
import Progress from './component/Progress';
import Description from './component/Description';
import FixedTop from './component/FixedTop';
import FixedBottom from './component/FixedBottom';
import BannerTop from './component/BannerTop';
import usePromotionQuery from 'queries/usePromotionQuery';
import { useCheckSessionWithoutIntercept } from 'queries/useMemberQuery';
import dayjs, { Dayjs } from 'dayjs';
import { useEffect, useState } from 'react';
import usePromotionModal from '../hook/usePromoModal';
import { PostMessageService } from 'services';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

export interface Promotion1Props {
  promotionId: number;
  isLogin: boolean;
  applyStartDtm?: Dayjs;
  applyEndDtm?: Dayjs;
  isLoading?: boolean;
}

const Promotion1Page = () => {
  const promotionId = 1;
  const { useGetPromotionInfo } = usePromotionQuery(promotionId);
  const promotionInfo = useGetPromotionInfo();
  const [isBannerLoaded, setIsBannerLoaded] = useState(false);
  const checkSession = useCheckSessionWithoutIntercept(true);
  const msgService = new PostMessageService();
  const { openPromotionEnded } = usePromotionModal(msgService);
  const navigate = useCustomNavigate();

  useEffect(() => {
    if (!promotionInfo.isLoading && promotionInfo.data?.code !== '000000') {
      // 프로모션 404 시
      if (promotionInfo.data?.code === '600101') {
        openPromotionEnded().finally(() => {
          navigate(-1);
        });
      }
      // 프로모션 응모 기간 종료 시
      else if (promotionInfo.data?.code === '600102') {
        openPromotionEnded();
      }
    }
  }, [promotionInfo.isLoading, promotionInfo.data]);

  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const applyStartDtm = promotionInfo.data?.result?.applyStartDtm
    ? dayjs.unix(promotionInfo.data.result.applyStartDtm)
    : undefined;
  const applyEndDtm = promotionInfo.data?.result?.applyEndDtm
    ? dayjs.unix(promotionInfo.data.result.applyEndDtm)
    : undefined;
  const downwardProps: Promotion1Props = {
    promotionId,
    isLogin,
    applyStartDtm,
    applyEndDtm,
  };

  const handleOnBannerLoaded = () => setIsBannerLoaded(true);

  return (
    <>
      {!promotionInfo.isLoading && (
        <S.Container>
          <BannerTop onLoad={handleOnBannerLoaded} />
          {isBannerLoaded && (
            <S.Content>
              <Progress {...downwardProps} />
              <Description />
            </S.Content>
          )}
          <Footer />
          <FixedTop />
          <FixedBottom {...downwardProps} />
        </S.Container>
      )}
    </>
  );
};

export default Promotion1Page;
