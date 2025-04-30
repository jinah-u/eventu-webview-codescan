import { PointHistory, PointType } from 'services/pointService';
import * as S from '../PointHistory.style';
import { InfiniteScroll } from 'components';
import DateTimeUtils from 'utils/dateTimeUtils';
import PointHistoryEmptyState from './PointHistoryEmptyState';
import PointHistoryListSkeleton from 'components/skeletons/PointHistoryListSkeleton';
import usePointQuery from 'queries/usePointQuery';

interface PointHistoryListItemProps {
  pointHistory: PointHistory;
  pointTypes: PointType[];
}

const PointHistoryListItem = ({
  pointHistory: { point, occurrenceType, getScheduleDtm, pointTypeCode },
  pointTypes,
}: PointHistoryListItemProps) => {
  return (
    <S.ListItem>
      <S.ItemContainer>
        <S.ItemLabelBox>
          <S.ItemLabel>
            {occurrenceType === 'expired'
              ? '포인트 소멸 (기간 소멸)'
              : (pointTypes.find(type => type.pointTypeCode === pointTypeCode)?.pointTypeName ??
                '')}
          </S.ItemLabel>
          <S.ItemDate>{DateTimeUtils.YYYYMMDD(getScheduleDtm)}</S.ItemDate>
        </S.ItemLabelBox>
        <S.ItemPoint isMinus={occurrenceType !== 'get'}>
          {occurrenceType === 'get' && '+'}
          {point.toLocaleString()}
        </S.ItemPoint>
      </S.ItemContainer>
    </S.ListItem>
  );
};

const PointHistoryList = () => {
  const { useGetPointTypes, useGetPointHistories } = usePointQuery();
  const { data: pointTypes } = useGetPointTypes();
  const pointHistoryList = useGetPointHistories();
  const { data, isLoading } = pointHistoryList;

  return (
    <S.PointHistoryListContainer>
      <S.ListTitle>포인트 내역</S.ListTitle>
      {isLoading ? (
        <PointHistoryListSkeleton />
      ) : (
        <InfiniteScroll useInfiniteQueryResult={pointHistoryList}>
          {data && data.pages[0].list.length > 0 ? (
            data.pages.map((page, pageIdx) => (
              <div key={`point-history-${pageIdx}`}>
                {page.list.map((history, historyIdx) => (
                  <PointHistoryListItem
                    key={`${pageIdx}-${historyIdx}`}
                    pointHistory={history}
                    pointTypes={pointTypes.result}
                  />
                ))}
              </div>
            ))
          ) : (
            <PointHistoryEmptyState />
          )}
        </InfiniteScroll>
      )}
    </S.PointHistoryListContainer>
  );
};
export default PointHistoryList;
