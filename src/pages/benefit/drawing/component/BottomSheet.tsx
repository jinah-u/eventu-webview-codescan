import { Box, Dialog, DialogContent, DialogTitle, styled } from '@mui/material';

const PointCalculateModal = styled(Dialog)``;

const PointCalculateWrapper = styled(Box)``;

const BottomSheet = () => {
  return (
    <PointCalculateModal open fullWidth>
      <PointCalculateWrapper>
        <DialogTitle>스타벅스 아메리카노</DialogTitle>
        <DialogContent>내용</DialogContent>
      </PointCalculateWrapper>
    </PointCalculateModal>
  );
};

export default BottomSheet;
