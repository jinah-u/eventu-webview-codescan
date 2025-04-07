import { styled } from '@mui/material';
import { EventUBtn } from 'components';
import { FixedBottomContainer } from 'components/containers/FixedContainer';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';

const Container = styled(FixedBottomContainer)(({ theme }) => ({
  backgroundColor: theme.palette.white.main,
  padding: '8px 10px !important',
  display: 'flex',
  alignItems: 'center',
  gap: 4,
}));

const FixedBottom = () => {
  const msgService = new PostMessageService();
  const { shareSheet: openShareSheet } = usePostMessage(msgService);

  const handleClickShare = () => {
    openShareSheet({
      message: [
        '🎉 {100만원 상품권}, {스타벅스} 당첨!',
        '친구와 이벤트U에서 경품에 도전하세요.',
        '',
        '▼ 지금 참여하기 ▼',
        '링크따야함',
        '추천코드: 코드따야함',
        '',
        '이벤트 페이지에서 추천코드를 입력해주세요.',
      ].join('\n'),
    });
  };

  return (
    <Container>
      <EventUBtn buttontype="primaryFilled2" fullWidth onClick={handleClickShare}>
        추천 코드 입력하기
      </EventUBtn>
      <EventUBtn buttontype="primaryFilled" fullWidth onClick={handleClickShare}>
        친구 초대하기
      </EventUBtn>
    </Container>
  );
};

export default FixedBottom;
