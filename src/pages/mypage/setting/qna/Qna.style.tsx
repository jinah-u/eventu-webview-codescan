import { Container as MuiContainer, styled } from '@mui/material';
import { EventUBtn } from 'components';
import { QNA_STATUS_CD } from 'constants/cs';
import { QnaStatusCd } from 'types/cs';
import noResultWriteSrc from 'assets/images/pages/mypage/no_result_write.png';

export const Container = styled(MuiContainer)(({ theme }) => ({
  backgroundColor: theme.palette.black2.main,
  minHeight: '100dvh',
}));
/**
 * qnaList.length > 0
 */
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
    qnaStatusCd === QNA_STATUS_CD.COMPLETED
      ? theme.palette.brand50.main
      : theme.palette.black60.main,
  minWidth: 53,
}));
export const Title = styled('div')`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
/**
 * qnaList.length === 0
 */
export const NoResultContainer = styled('div')`
  height: 100dvh;
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const NoResultContentContainer = styled('div')(({ theme }) => ({
  ...theme.typography.body1,
  color: theme.palette.black50.main,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 12,
}));

export const NoResultWriteIcon = styled(props => (
  <img src={noResultWriteSrc} alt="결과없음 아이콘" {...props} />
))`
  width: 54px;
  height: 54px;
`;

/**
 * 푸터
 */
export const FooterContainer = styled(MuiContainer)(({ theme }) => ({
  position: 'fixed',
  bottom: 0,
  width: '100%',
  backgroundColor: theme.palette.black2.main,
  padding: '4px 20px !important',
}));

export const BottomButton = styled(EventUBtn)`
  width: 100%;
`;
