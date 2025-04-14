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
import { useEffect, useState } from 'react';
import usePromotionModal from '../hook/usePromoModal';
import { PostMessageService } from 'services';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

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

  // useEffect(() => {
  //   // 프로모션 페이지 진입 상태에서 웅모 종료 시
  //   if (
  //     !promotionInfo.data?.result?.applyEndDtm ||
  //     dayjs().isAfter(dayjs.unix(promotionInfo.data?.result?.applyEndDtm))
  //   ) {
  //     return;
  //   }

  //   const restTime = promotionInfo.data.result.applyEndDtm * 1000 - Date.now();
  //   const reloadTimer = setTimeout(() => window.location.reload(), restTime);
  //   return () => {
  //     clearTimeout(reloadTimer);
  //   };
  // }, [promotionInfo.data]);

  const isApplicationPeriod = promotionInfo.data?.result
    ? dayjs().isBetween(
        dayjs.unix(promotionInfo.data.result.applyStartDtm),
        dayjs.unix(promotionInfo.data.result.applyEndDtm),
      )
    : false;
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const handleOnBannerLoaded = () => setIsBannerLoaded(true);

  const downwardProps: Promotion1Props = {
    promotionId,
    isLogin,
    isApplicationPeriod,
  };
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
