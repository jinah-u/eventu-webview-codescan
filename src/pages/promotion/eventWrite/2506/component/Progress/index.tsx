import { EventUTypography } from 'components';
import { Promotion1Props } from '../..';
import * as S from './index.style';
import imgCupSrc from 'assets/images/pages/promotion/eventWrite/ic_cup.png';
import imgIceSrc from 'assets/images/pages/promotion/eventWrite/ic_ice.png';
import imgWaterDropsSrc from 'assets/images/pages/promotion/eventWrite/ic_water_drops.png';
import imgCoffeeBeanSrc from 'assets/images/pages/promotion/eventWrite/ic_coffee_bean.png';
import imgCoffeeSrc from 'assets/images/pages/promotion/eventWrite/ic_coffee.png';
import iconDoneSrc from 'assets/images/pages/promotion/eventWrite/ic_check_done.png';
import StepIcon from '../../../../component/Icons/StepIcon';
import usePromotionQuery from 'queries/usePromotionQuery';
import { PostMessageService } from 'services';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import GradientBtn from 'components/buttons/GradientBtn';
import usePromotionModal from '../../hook/usePromoModal';
import eventUQueryClient from 'queries/eventUQueryClient';
import promotionQueryKeys from 'queries/queryKeys/promotionQueryKeys';
import { usePostMessage } from 'hooks';
import usePromoSse from 'pages/promotion/component/hooks/usePromoSse';
import { parserUtils } from 'utils';

const Progress = ({ promotionId, isLogin, phoneNum, isApplicationPeriod }: Promotion1Props) => {
  const msgService = new PostMessageService();

  const { useGetTicketList, useGetApplicationList, useApplyPromotion } =
    usePromotionQuery(promotionId);
  const totalTicket = useGetTicketList({ enabled: isLogin, containUsedTicket: true });
  const unusedTicket = useGetTicketList({ enabled: isLogin, containUsedTicket: false });
  const applications = useGetApplicationList(isLogin);
  const { activeInventory } = usePromoSse(1, isLogin);
  const { mutateAsync: applyPromotion, isPending: isApplicationPending } = useApplyPromotion();
  const { openConfirmApply, openApplySucceed, openApplyFailedByQty, openPromotionEnded } =
    usePromotionModal(msgService);
  const navigate = useCustomNavigate();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const CTAButton = ({
    onClick,
    ctaText,
    ...props
  }: React.ComponentProps<typeof GradientBtn> & { ctaText: string }) => (
    <GradientBtn
      {...props}
      onClick={ev => {
        logAnalyticsEvent({
          eventName: 'promo_cta_click',
          params: { promo_id: 1, params: { button_text: ctaText } },
        });
        onClick(ev);
      }}
    />
  );

  const renderSteps = () => {
    return [imgCupSrc, imgIceSrc, imgWaterDropsSrc, imgCoffeeBeanSrc, imgCoffeeSrc].map(
      (src, index) => (
        <StepIcon
          key={index}
          imgSrc={src}
          description={`${index + 1}건`}
          active={(() => {
            const unusedCnt = unusedTicket.data?.result?.pagination?.total || 0;
            if (unusedCnt === 0) return false;
            if (unusedCnt % 5 === 0) return true;
            return index <= (unusedCnt % 5) - 1;
          })()}
        />
      ),
    );
  };

  const renderChipContent = () => {
    if (!isApplicationPeriod) {
      return <>커피가 모두 소진되었어요😭</>;
    }
    if (!isLogin) {
      return (
        <>
          커피 완성까지{' '}
          <EventUTypography typographyKey="descriptionB" colorKey="black90" inline>
            ?건
          </EventUTypography>{' '}
          남았어요
        </>
      );
    }
    if ((activeInventory?.quantity || 0) <= 0) {
      return <>커피가 모두 소진되었어요😭</>;
    }
    const unusedCnt = unusedTicket.data?.result?.pagination?.total || 0;
    if (unusedCnt >= 5) {
      return (
        <>
          커피{' '}
          <EventUTypography typographyKey="descriptionB" colorKey="black90" inline>
            {Math.floor(unusedCnt / 5).toLocaleString()}개
          </EventUTypography>{' '}
          제작 완료!
        </>
      );
    }

    return (
      <>
        커피 완성까지{' '}
        <EventUTypography typographyKey="descriptionB" colorKey="black90" inline>
          {5 - unusedCnt}건
        </EventUTypography>{' '}
        남았어요
      </>
    );
  };

  const renderButton = () => {
    if (!isApplicationPeriod) {
      return (
        <CTAButton
          ctaText="이벤트 종료"
          onClick={() => {
            openPromotionEnded();
          }}>
          이벤트 종료
        </CTAButton>
      );
    }
    if (!isLogin) {
      return (
        <CTAButton
          ctaText="로그인 후 참여하기"
          onClick={() => {
            navigate('/loginBridge');
          }}>
          로그인 후 참여하기
        </CTAButton>
      );
    }
    if (activeInventory?.quantity <= 0) {
      return (
        <CTAButton
          ctaText="이벤트 등록하고 100P 받기"
          onClick={() => {
            window.open('/event/write/entry');
          }}>
          이벤트 등록하고 100P 받기
        </CTAButton>
      );
    }
    if (unusedTicket.data?.result?.pagination.total >= 5) {
      return (
        <CTAButton
          ctaText="지금 커피 받기"
          onClick={async () => {
            if (isApplicationPending) return;

            const modalResult = await openConfirmApply(parserUtils.addHyphen(phoneNum));
            if (modalResult === 'pressCancel') {
              return navigate('/mypage/setting/phone');
            } else if (modalResult === 'pressConfirm') {
              try {
                const { code, messages } = await applyPromotion(activeInventory.inventoryId);
                if (code === '000000') {
                  logAnalyticsEvent({
                    eventName: 'promo_view_participate_complete_popup',
                    params: { promo_id: 1 },
                  });
                  logAnalyticsEvent({
                    eventName: 'promo_view_reward_success_popup',
                    params: {
                      promo_id: 1,
                      rewrard_name: activeInventory?.nm,
                      issued_reward_quantity:
                        (applications.data?.result?.pagination?.total || 0) + 1, // 성공했으므로 +1
                    },
                  });
                } else {
                  logAnalyticsEvent({
                    eventName: 'promo_reward_failure',
                    params: {
                      promo_id: 1,
                      rewrard_name: activeInventory?.nm,
                      issued_reward_quantity: applications.data?.result?.pagination?.total || 0,
                      failure_reason: messages.join(', '),
                    },
                  });
                }

                if (code === '000000') {
                  await openApplySucceed();
                } else if (code === '600102') {
                  openPromotionEnded();
                } else if (code === '600106') {
                  openApplyFailedByQty();
                }
              } catch (_) {
                // nothing to do
              } finally {
                eventUQueryClient.invalidateQueries({ queryKey: promotionQueryKeys._def });
              }
            }
          }}>
          <S.DoneIcon src={iconDoneSrc} />
          지금 커피 받기
        </CTAButton>
      );
    }

    return (
      <CTAButton
        ctaText="이벤트 등록하고 커피 재료 받기"
        onClick={() => {
          window.open('/event/write/entry');
        }}>
        이벤트 등록하고 커피 재료 받기
      </CTAButton>
    );
  };

  const renderApplications = () => {
    if (!isLogin) return '? 개';
    return `${applications.data?.result?.pagination?.total?.toLocaleString() || 0} 개`;
  };

  const renderQty = () => {
    if (!isApplicationPeriod)
      return (
        <EventUTypography typographyKey="descriptionM" colorKey="brand50">
          (이벤트 종료)
        </EventUTypography>
      );
    if (!isLogin) return '(로그인 후 확인 가능)';

    const qty = activeInventory?.quantity || 0;
    if (qty === 0) {
      return (
        <EventUTypography typographyKey="descriptionM" colorKey="brand50">
          (제작 가능한 커피 모두 소진)
        </EventUTypography>
      );
    }

    return `(${qty.toLocaleString()}개까지 제작 가능)`;
  };

  const renderTicketTotal = () => {
    if (!isLogin) return '? 건';
    return `${totalTicket.data?.result?.pagination.total?.toLocaleString() || 0} 건`;
  };

  return (
    <S.Container>
      <S.BrownCard>
        <S.FontGmarket fontSize={20} fontWeight={700} colorKey="white">
          이벤트 5건을 등록하면
          <br />
          <span style={{ color: '#FFFF00' }}>커피</span>를 받을 수 있어요!
        </S.FontGmarket>
        <div style={{ display: 'flex', gap: 3, justifyContent: 'center', marginBottom: 14 }}>
          {renderSteps()}
        </div>
        <EventUTypography typographyKey="body3M" colorKey="white">
          <span style={{ opacity: 0.6 }}>등록한 이벤트가 검수 완료되면 커피 재료를 드려요</span>
        </EventUTypography>
        <div>
          <S.BrownCardChip>{renderChipContent()}</S.BrownCardChip>
        </div>
        {renderButton()}
      </S.BrownCard>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <S.GrayCard isUpper>
          <S.FontGmarket fontSize={16} fontWeight={700} colorKey="black90">
            내가 만든 커피
          </S.FontGmarket>
          <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'right' }}>
            <EventUTypography typographyKey="body1B" colorKey="brand50">
              {renderApplications()}
            </EventUTypography>
            <EventUTypography typographyKey="descriptionM" colorKey="black40">
              {renderQty()}
            </EventUTypography>
          </div>
        </S.GrayCard>
        <S.GrayCard>
          <S.FontGmarket fontSize={12} fontWeight={700} colorKey="black60">
            등록한 이벤트
          </S.FontGmarket>
          <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'right' }}>
            <EventUTypography typographyKey="body3B" colorKey="black60">
              {renderTicketTotal()}
            </EventUTypography>
            <EventUTypography typographyKey="descriptionM" colorKey="black40">
              (검수 완료 기준)
            </EventUTypography>
          </div>
        </S.GrayCard>
      </div>
    </S.Container>
  );
};

export default Progress;
