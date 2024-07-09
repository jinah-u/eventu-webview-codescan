import { Box, Container, Divider, Modal, styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import { ReactComponent as PointIcon } from 'assets/icons/icon_point_black.svg';
import { ReactComponent as MinusIcon } from 'assets/icons/ico_minus.svg';
import { ReactComponent as AddIcon } from 'assets/icons/ico_add.svg';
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
`;

const PointCalculateTitle = styled(Box)`
  color: ${eventUColor.black90};
  text-align: center;
  font-size: 18px;
  font-style: normal;
  font-weight: 700;
  line-height: 32px;
`;

const PointWrapper = styled(Box)`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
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
`;

const CntButton = styled(EventUBtn)`
  height: 40px;
`;

const CntInputWrapper = styled(Box)`
  border-radius: 12px;
  border: 1px solid ${eventUColor.brand40};
  height: 40px;
  width: 100%;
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

const BottomSheet = () => {
  return (
    <PointCalculateModal open>
      <PointCalculateContainer>
        <PointCalculateWrapper>
          <PointCalculateTitle>스타벅스 아메리카노(ICE)</PointCalculateTitle>
          <PointWrapper>
            <PointLabel>보유포인트</PointLabel>
            <PointCnt>
              <PointIcon />
              8400
            </PointCnt>
          </PointWrapper>
          <Divider />
          <ApplyLimitCnt>최대 응모 가능 수 : 50</ApplyLimitCnt>
          <CntController>
            <CntButton buttontype="secondaryFilled">최소</CntButton>
            <CntInputWrapper>
              <MinusBtn />
              <CntInput disabled value={1} />
              <AddBtn />
            </CntInputWrapper>
            <CntButton buttontype="secondaryFilled">최대</CntButton>
          </CntController>
          <ApplyPoint>사용포인트</ApplyPoint>
        </PointCalculateWrapper>
      </PointCalculateContainer>
    </PointCalculateModal>
  );
};

export default BottomSheet;
