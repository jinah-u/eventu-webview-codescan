import { Collapse, styled } from '@mui/material';
import { NoticeResponse } from 'types/cs';
import { dateTimeUtils } from 'utils';
import { ReactComponent as ArrowDownIcon } from 'assets/icons/select_ico_under_arrow.svg';
import Rotate from 'components/rotate/Rotate';

const S = {
  ListItem: styled('div')``,
  Header: styled('div')`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px;
  `,
  HeaderLeft: styled('div')`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-right: 16px;
  `,
  HeaderTitle: styled('span')(({ theme }) => ({
    ...theme.typography.body1M,
    color: theme.palette.black90.main,
    maxHeight: 48,
    // for ellipsis
    display: '-webkit-box',
    wordBreak: 'break-word',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
  })),
  HeaderDate: styled('span')(({ theme }) => ({
    ...theme.typography.body2,
    color: theme.palette.black50.main,
  })),
  Content: styled('div')(({ theme }) => ({
    padding: 20,
    backgroundColor: theme.palette.black2.main,
  })),
};

interface NoticeListItemProps {
  notice: NoticeResponse;
  isExpanded: boolean;
  onClick: () => unknown;
}
const NoticeListItem = ({ notice, isExpanded, onClick }: NoticeListItemProps) => {
  return (
    <S.ListItem onClick={onClick}>
      <S.Header>
        <S.HeaderLeft>
          <S.HeaderDate>{dateTimeUtils.YYYYMMDD(notice.registerDtm)}</S.HeaderDate>
          <S.HeaderTitle>{notice.noticeTitle}</S.HeaderTitle>
        </S.HeaderLeft>
        <Rotate isRotate={isExpanded} millis={300}>
          <ArrowDownIcon height={20} width={20} display="block" />
        </Rotate>
      </S.Header>
      <Collapse in={isExpanded}>
        <S.Content dangerouslySetInnerHTML={{ __html: notice.noticeContent }} />
      </Collapse>
    </S.ListItem>
  );
};

export default NoticeListItem;
