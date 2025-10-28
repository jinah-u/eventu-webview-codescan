import Lottie from 'lottie-react';
import { Container, styled } from '@mui/material';
import winningHeaderImage from 'assets/images/pages/drawing_winning_header2.png';
import { EventUBtn } from '../../../../components';
import { eventUColor } from '../../../../constants/colors';
import particleLottie from 'assets/lotties/event-popup-particle.json';
import { useEffect, useState } from 'react';
import usePostMessage from '../../../../hooks/usePostMessage.hook';
import { PostMessageService } from '../../../../services';
import { snackbarStore } from '../../../../stores';
import { useGetDrawingWiningById } from '../../../../queries/useDrawingQuery';
import { useParams } from 'react-router-dom';
import { dateTimeUtils } from 'utils';

const ParticleWrapper = styled('div')`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10;
`;

const ButtonWrapper = styled('div')`
  width: 100%;
  position: sticky;
  bottom: 0;
  left: 0;
  right: 0;
  margin: 0 auto;
  height: 80px;
  padding: 8px 20px;
  background: #fff;
  border-top: 1px solid #f0f0f0;
  text-align: center;
`;

const WinningContainer = styled(Container)`
  position: relative;
  height: calc(100vh + 73px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const WinningWrapper = styled('div')`
  display: flex;
  flex-direction: column;
  width: 320px;
  gap: 12px;
`;

const WinningHeaderImg = styled('img')`
  width: 320px;
  margin-top: 20px;
`;

const WinningHeaderTextWrapper = styled('div')`
  color: ${eventUColor.black90};
  text-align: center;
  font-family: 'Noto Sans KR';
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 32px;
`;

const CouponImgWrapper = styled('img')`
  width: 100%;
  height: 315px;
  align-self: stretch;
  border-radius: 16px;
  padding: 2px;
  background: linear-gradient(
    133.97deg,
    ${eventUColor.brand50} 0%,
    #42cacc 50%,
    ${eventUColor.brand50} 100%
  );
  box-shadow: 0px 0px 4px 0px rgba(121, 16, 225, 0.15);
`;

const DetailWrapper = styled('div')`
  display: flex;
  padding: 20px;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  align-self: stretch;

  border-radius: 12px;
  background: #fff;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.15);
`;

const InfoTextWrapper = styled('div')`
  display: flex;
  flex-direction: column;
`;

const InfoText = styled('span')`
  color: ${eventUColor.black90};
  font-family: 'Noto Sans KR';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 18px;
`;

const WarningText = styled(InfoText)`
  color: ${eventUColor.red50};
`;

const WinningDetail = () => {
  const service = new PostMessageService();
  const params = useParams();
  const winingId = Number(params.winningId);
  const { data } = useGetDrawingWiningById(winingId);
  const { openToSnackbar } = snackbarStore();
  const { fileDown } = usePostMessage(service);
  const [startAnimation, setStartAnimation] = useState(0);

  useEffect(() => {
    setStartAnimation(1);
  }, []);

  const handleImageDown = async () => {
    fileDown(data?.result.barcodeImgUrl ?? '').then(response => {
      if (response.payload.isSuccess) {
        openToSnackbar('쿠폰 이미지가 저장되었어요');
      } else {
        openToSnackbar('쿠폰 이미지가 저장이 실패되었습니다.');
      }
    });
  };

  const startDt = dateTimeUtils.slashYYMMDD(data?.result.validStartDt ?? '');
  const endDt = dateTimeUtils.slashYYMMDD(data?.result.validEndDt ?? '');

  const couponInfo: { label: string; value: string }[] = [
    { label: '교환처', value: data?.result.brandNm },
    { label: '상품명', value: data?.result.productNm },
    { label: '유효기간', value: `${startDt} ~ ${endDt}` },
  ];

  return (
    <WinningContainer>
      <WinningWrapper>
        <ParticleWrapper>
          <Lottie animationData={particleLottie} loop={false} start={startAnimation} />
        </ParticleWrapper>
        <WinningHeaderImg src={winningHeaderImage} />
        <WinningHeaderTextWrapper children="행운경품 당첨을 축하드려요!" />
        <CouponImgWrapper src={data?.result.barcodeImgUrl} />
        <DetailWrapper>
          <InfoTextWrapper>
            {couponInfo?.map(_c => <InfoText children={`${_c.label} : ${_c.value}`} />)}
          </InfoTextWrapper>
          <WarningText children="*본 쿠폰은 프로모션(B2B) 발송상품으로 유효기간 연장 및 환불 대상이 아닙니다." />
        </DetailWrapper>
      </WinningWrapper>
      <ButtonWrapper>
        <EventUBtn buttontype="primaryFilled" onClick={handleImageDown} style={{ width: '320px' }}>
          이미지 저장
        </EventUBtn>
      </ButtonWrapper>
    </WinningContainer>
  );
};

export default WinningDetail;
