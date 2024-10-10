import { Box, Container, Modal, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import drawingCompleteImg from 'assets/images/pages/drawing_complete.png';
import { EventUBtn } from 'components';

const PointCalculateModal = styled(Modal)``;

const PointCalculateContainer = styled(Container)`
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  height: 100%;
`;

const PointCalculateWrapper = styled(Box)`
  background-color: white;
  padding: 20px;
  border-radius: 20px 20px 0px 0px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const PointCalculateTitle = styled(Box)`
  color: ${eventUColor.black90};
  text-align: center;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 32px;
`;

const PointCalculateText = styled(Box)`
  color: ${eventUColor.black80};
  font-family: 'Noto Sans KR';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  text-align: center;
`;

const ModalImg = styled('img')`
  width: 100%;
`;

export interface CompleteBottomSheetProps {
  open: boolean;
  onClose: () => void;
}

const CompleteBottomSheet = ({ open, onClose }: CompleteBottomSheetProps) => {
  return (
    <PointCalculateModal open={open}>
      <PointCalculateContainer>
        <PointCalculateWrapper>
          <PointCalculateTitle>응모 완료!</PointCalculateTitle>
          <PointCalculateText>좋은 소식이 있기를 응원할게요!</PointCalculateText>
          <ModalImg src={drawingCompleteImg} />
          <EventUBtn buttontype="primaryFilled" onClick={onClose} fullWidth>
            계속 응모하기
          </EventUBtn>
        </PointCalculateWrapper>
      </PointCalculateContainer>
    </PointCalculateModal>
  );
};

export default CompleteBottomSheet;
