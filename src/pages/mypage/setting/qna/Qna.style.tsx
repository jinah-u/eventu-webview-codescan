import { styled } from '@mui/material';
import { QNA_STATUS_CD } from 'constants/cs';
import { QnaStatusCd } from 'types/cs';

export const Container = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
  minHeight: '100dvh',
}));
export const TitleText = styled('span')(({ theme }) => ({
  ...theme.typography.body1M,
  color: theme.palette.black90.main,
  maxHeight: 48,
  marginRight: 16,
  // for ellipsis
  display: '-webkit-box',
  wordBreak: 'break-word',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
}));

interface StatusTextProps {
  qnaStatusCd: QnaStatusCd;
}
export const StatusText = styled('span')<StatusTextProps>(({ theme, qnaStatusCd }) => ({
  ...theme.typography.body2,
  color:
    qnaStatusCd === QNA_STATUS_CD.답변완료
      ? theme.palette.brand50.main
      : theme.palette.black60.main,
  minWidth: 53,
}));
export const Title = styled('div')`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
