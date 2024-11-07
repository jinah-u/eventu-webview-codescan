import { PointHistory, PointType } from 'services/pointService';
import * as S from '../PointHistory.style';
import { InfiniteScroll } from 'components';
import DateTimeUtils from 'utils/dateTimeUtils';
import PointHistoryEmptyState from './PointHistoryEmptyState';
import { Box, Container, Divider, styled } from '@mui/material';
import PointHistoryListSkeleton from 'components/skeletons/PointHistoryListSkeleton';
import background from 'assets/images/empty/empty_profile.png';
import { Pagination } from 'types';
import { InfiniteData, UseInfiniteQueryResult } from '@tanstack/react-query';

interface PointHistoryListProps {
  pointHistoryList: UseInfiniteQueryResult<
    InfiniteData<Pagination.Page<PointHistory>, unknown>,
    Error
  >;
  pointTypes: PointType[];
}

interface PointHistoryListItemProps {
  pointHistory: PointHistory;
  pointTypes: PointType[];
}
const PointHistoryEmptyContainer = styled(Container)({
  height: '90vh',
  display: 'flex',
  flexDirection: 'row',
  justifyContent: 'center',
});
const PointHistoryEmptyContentsBox = styled(Box)({
  height: 'fit-content',
  paddingTop: 200,
});
const PointHistoryEmptyImgBox = styled(Box)({
  width: 200,
  height: 200,
  background: `center / cover no-repeat url(${background})`,
});
const PointHistoryEmptyText = styled('span')(({ theme }) => ({
  ...theme.typography.body1B,
  textAlign: 'center',
}));
const PointHistoryEmpty = () => {
  return (
    <PointHistoryEmptyContainer>
      <PointHistoryEmptyContentsBox>
        <PointHistoryEmptyImgBox></PointHistoryEmptyImgBox>
        <PointHistoryEmptyText>포인트 내역이 없어요(임시)</PointHistoryEmptyText>
      </PointHistoryEmptyContentsBox>
    </PointHistoryEmptyContainer>
  );
};
const PointHistoryListItem = ({
  pointHistory: { point, occurrenceType, occurrenceDtm, pointTypeCode },
  pointTypes,
}: PointHistoryListItemProps) => {
  return (
    <S.ListItem>
      <S.ItemContainer>
        <S.ItemLabelBox>
          <S.ItemLabel>
            {pointTypes.find(type => type.pointTypeCode === pointTypeCode)?.pointTypeName ?? ''}
          </S.ItemLabel>
          <S.ItemDate>{DateTimeUtils.YYYYMMDD(occurrenceDtm)}</S.ItemDate>
        </S.ItemLabelBox>
        <S.ItemPoint isMinus={occurrenceType === 'use'}>
          {occurrenceType === 'get' && '+'}
          {point.toLocaleString()}
        </S.ItemPoint>
      </S.ItemContainer>
    </S.ListItem>
  );
};

const PointHistoryList = ({ pointHistoryList, pointTypes }: PointHistoryListProps) => {
  const { data, isLoading } = pointHistoryList;
  if (!data || data.pages.length === 0) {
    return <PointHistoryEmptyState />;
  }

  return (
    <S.PointHistoryListContainer>
      <S.ListTitle>포인트 내역</S.ListTitle>
      <Divider style={{ margin: 0 }} />
      {isLoading ? (
        <PointHistoryListSkeleton />
      ) : (
        <InfiniteScroll useInfiniteQueryResult={pointHistoryList}>
          {data.pages.length > 0 ? (
            data.pages.map((page, pageIdx) => (
              <div key={`point-history-${pageIdx}`}>
                {page.list.map((history, historyIdx) => (
                  <PointHistoryListItem
                    key={`${pageIdx}-${historyIdx}`}
                    pointHistory={history}
                    pointTypes={pointTypes}
                  />
                ))}
              </div>
            ))
          ) : (
            <PointHistoryEmpty />
          )}
        </InfiniteScroll>
      )}
    </S.PointHistoryListContainer>
  );
};
export default PointHistoryList;
