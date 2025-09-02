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
import usePromotionModal from './hook/usePromoModal';
import { PostMessageService } from 'services';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { usePostMessage } from 'hooks';

export interface Promotion1Props {
  promotionId: number;
  isLogin: boolean;
  isApplicationPeriod: boolean;
  phoneNum?: string;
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
  const { logAnalyticsEvent } = usePostMessage(msgService);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'view_promotion', params: { promotion_id: 1 } });
  }, []);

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

  const isApplicationPeriod = promotionInfo.data?.result
    ? dayjs().isBetween(
        dayjs.unix(promotionInfo.data.result.applyStartDtm),
        dayjs.unix(promotionInfo.data.result.applyEndDtm),
      )
    : false;
  const isLogin = !checkSession.isLoading && !checkSession.isError;
  const phoneNum = checkSession?.data?.data?.result?.phoneNum;
  const handleOnBannerLoaded = () => setIsBannerLoaded(true);

  const downwardProps: Promotion1Props = {
    promotionId,
    isLogin,
    isApplicationPeriod,
    phoneNum,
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
