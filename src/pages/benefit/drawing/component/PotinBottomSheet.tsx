import { Box, Container, Divider, keyframes, Modal, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { ReactComponent as PointIcon } from 'assets/icons/icon_point_black.svg';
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

const slideUp = keyframes`
  from {
    transform: translateY(100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const PointCalculateWrapper = styled(Box)`
  background-color: white;
  padding: 20px;
  border-radius: 20px 20px 0px 0px;
`;

const PointCalculateTitle = styled(Box)`
  color: ${eventUColor.black90};
  text-align: center;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 32px;
  padding-bottom: 20px;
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
  width: 100%;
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

export interface PotinBottomSheetProps {
  title: string;
  myTotalPoint: number;
  applyPoint: number;
  maxApplyCnt: number;
  totalApplyCnt: number;
  open: boolean;
  onClose: () => void;
  onApply: (quantity: number) => void;
}

const PotinBottomSheet = ({
  title,
  myTotalPoint,
  maxApplyCnt,
  applyPoint,
  totalApplyCnt,
  open,
  onClose,
  onApply,
}: PotinBottomSheetProps) => {
  const [quantity, setQuantity] = useState(0);

  const addQuantity = () => {
    if (maxApplyCnt - totalApplyCnt <= quantity) return;
    if ((quantity + 1) * applyPoint <= myTotalPoint) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    quantity > 0 && setQuantity(quantity - 1);
  };

  const setMaxQuantity = () => {
    if ((maxApplyCnt - totalApplyCnt) * applyPoint <= myTotalPoint) {
      setQuantity(maxApplyCnt - totalApplyCnt);
    } else {
      setQuantity(Math.floor(myTotalPoint / applyPoint));
    }
  };

  const setMinQuantity = () => {
    setQuantity(1);
  };

  const handleClose = () => {
    onClose();
  };

  const onSubmit = () => {
    onApply(quantity);
    onClose();
  };

  useEffect(() => {
    setQuantity(0);
  }, [open]);

  return (
    <PointCalculateModal open={open}>
      <PointCalculateContainer>
        <PointCalculateWrapper sx={{ animation: `${slideUp} 0.5s ease-in-out` }}>
          <PointCalculateTitle>{title}</PointCalculateTitle>
          <PointWrapper>
            <PointLabel>보유포인트</PointLabel>
            <PointCnt>
              <PointIcon />
              {myTotalPoint.toLocaleString()}
            </PointCnt>
          </PointWrapper>
          <Divider />
          <ApplyLimitCnt>
            최대 응모 가능 수 : {(maxApplyCnt - totalApplyCnt).toLocaleString()}
          </ApplyLimitCnt>
          <CntController>
            <CntButton buttontype="secondaryFilled" onClick={setMinQuantity}>
              최소
            </CntButton>
            <CntInputWrapper>
              <MinusBtn onClick={decreaseQuantity} />
              <CntInput disabled value={quantity} />
              <AddBtn onClick={addQuantity} />
            </CntInputWrapper>
            <CntButton buttontype="secondaryFilled" onClick={setMaxQuantity}>
              최대
            </CntButton>
          </CntController>
          <PointWrapper>
            <PointLabel>사용포인트</PointLabel>
            <PointCntGray>
              <PointIcon style={{ color: eventUColor.black60 }} />
              {(quantity * applyPoint).toLocaleString()}
            </PointCntGray>
          </PointWrapper>
          <ButtonWrapper>
            <EventUBtn buttontype="primaryOutline" fullWidth onClick={handleClose}>
              닫기
            </EventUBtn>
            <EventUBtn
              buttontype="primaryFilled"
              fullWidth
              disabled={quantity === 0}
              onClick={onSubmit}>
              응모하기
            </EventUBtn>
          </ButtonWrapper>
        </PointCalculateWrapper>
      </PointCalculateContainer>
    </PointCalculateModal>
  );
};

export default PotinBottomSheet;
