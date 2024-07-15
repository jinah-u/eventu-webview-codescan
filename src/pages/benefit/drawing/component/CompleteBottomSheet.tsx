import { Box, Container, Divider, Modal, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import drawingCompleteImg from 'assets/images/pages/drawing_complete.png';
import { ReactComponent as MinusIcon } from 'assets/icons/ico_minus.svg';
import { ReactComponent as AddIcon } from 'assets/icons/ico_add.svg';
import { EventUBtn } from 'components';
import { useEffect, useState } from 'react';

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

const PointWrapper = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const ButtonWrapper = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  padding-top: 20px;
`;

const PointLabel = styled('span')`
  color: ${eventUColor.black60};
  font-family: 'Noto Sans KR';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
`;

const PointCnt = styled('span')`
  color: ${eventUColor.black100};
  font-family: Roboto;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;

const PointCntGray = styled('span')`
  color: ${eventUColor.black60};
  font-family: Roboto;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`;

const ApplyLimitCnt = styled('p')`
  color: ${eventUColor.black60};
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 18px;
`;

const CntController = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
  padding-bottom: 10px;
`;

const CntButton = styled(EventUBtn)`
  height: 40px;
`;

const CntInputWrapper = styled(Box)`
  border-radius: 12px;
  border: 1px solid ${eventUColor.brand40};
  height: 40px;
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding: 10px;
`;

const CntInput = styled('input')`
  border: 0;
  color: ${eventUColor.black100};
  text-align: center;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  &:disabled {
    color: ${eventUColor.black100};
    background-color: ${eventUColor.white};
  }
`;

const AddBtn = styled(AddIcon)`
  color: ${eventUColor.black30};
  width: 16px;
  cursor: pointer;
`;

const MinusBtn = styled(MinusIcon)`
  color: ${eventUColor.black30};
  width: 16px;
  cursor: pointer;
`;

const ApplyPoint = styled('span')`
  color: ${eventUColor.black60};
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 18px;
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
