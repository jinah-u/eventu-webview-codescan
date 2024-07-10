import * as S from './Notice.style';
import InfinityScroll from 'components/lists/InfinityScroll';
import useCsQuery from 'queries/useCsQuery';
import NoticeListItem from './components/NoticeListItem';
import { useState } from 'react';

const NoticePage = () => {
  const noticeResult = useCsQuery.useNoticeInfiniteQuery();
  const [activeItemId, setActiveItemId] = useState<number>(0);

  return (
    <S.NoticeContainer>
      <InfinityScroll useInfiniteQueryResult={noticeResult}>
        {noticeResult.data?.pages.map(page =>
          page.list.map(notice => (
            <S.NoticeListItemContainer key={notice.noticeId}>
              <NoticeListItem
                notice={notice}
                isExpanded={activeItemId === notice.noticeId}
                onClick={() =>
                  setActiveItemId(activeItemId === notice.noticeId ? 0 : notice.noticeId)
                }
              />
              <S.NoticeDivider />
            </S.NoticeListItemContainer>
          )),
        )}
      </InfinityScroll>
    </S.NoticeContainer>
  );
};

export default NoticePage;
