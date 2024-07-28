import Lottie from 'lottie-react';
import { Container, styled } from '@mui/material';
import winningHeaderImage from 'assets/images/pages/drawing_winning_header.png';
import couponSampleImgae from 'assets/images/temp/coupon_smaple.png';
import { ReactComponent as DownIcon } from 'assets/icons/ico_download.svg';
import { EventUBtn } from '../../../../components';
import { eventUColor } from '../../../../constants/colors';
import particleLottie from 'assets/lotties/event-popup-particle.json';
import { useEffect, useState } from 'react';
import usePostMessage from '../../../../hooks/usePostMessage.hook';
import { PostMessageService } from '../../../../services';
import { snackbarStore } from '../../../../stores';

const ParticleWrapper = styled('div')`
  position: absolute;
  top: 0;
  z-index: 10;
`;

const WinningContainer = styled(Container)`
  position: relative;
  padding: 20px !important;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
`;

const WinningHeaderImg = styled('img')`
  width: 320px;
`;

const CouponImg = styled('img')`
  width: 320px;
`;

const WarnningText = styled('span')`
  color: ${eventUColor.red50};
  text-align: center;
  font-family: 'Noto Sans KR';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 18px;
`;

const WinningDetail = () => {
  const service = new PostMessageService();
  const { openToSnackbar } = snackbarStore();
  const { fileDown } = usePostMessage(service);
  const [startAnimation, setStartAnimation] = useState(0);
  useEffect(() => {
    setStartAnimation(1);
  }, []);

  const handleImageDown = async () => {
    //fileUtils.downloadFile(couponSampleImgae);

    /*fileUtils.toDataUrl2("https://dev-bimg.eventu.co.kr/images/coupon/barcode/20240403170157_1_0000030745_barcode.jpg", (base64) => {
      console.warn(base64);
      fileDown(base64);
    });*/
    fileDown(
      'https://dev-bimg.eventu.co.kr/images/coupon/barcode/20240403170157_1_0000030745_barcode.jpg',
    ).then(response => {
      console.warn(response);
      if (response.payload.isSuccess) {
        openToSnackbar('쿠폰 이미지가 저장되었어요');
      } else {
        openToSnackbar('쿠폰 이미지가 저장이 실패되었습니다.');
      }
    });
  };

  return (
    <WinningContainer>
      <ParticleWrapper>
        <Lottie animationData={particleLottie} loop={false} start={startAnimation} />
      </ParticleWrapper>
      <WinningHeaderImg src={winningHeaderImage} />
      <CouponImg src={couponSampleImgae} />
      <EventUBtn buttontype="secondaryOutlineBlack90" onClick={handleImageDown}>
        이미지 저장
        <DownIcon />
      </EventUBtn>
      <WarnningText>
        본 쿠폰은 프로모션(B2B) 발송상품으로
        <br />
        유효기간 연장 및 환불 대상이 아닙니다.
      </WarnningText>
    </WinningContainer>
  );
};

export default WinningDetail;
