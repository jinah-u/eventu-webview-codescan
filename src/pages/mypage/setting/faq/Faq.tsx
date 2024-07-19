import { styled } from '@mui/material';
import { InfiniteScroll } from 'components';
import { List, ExpandableItem } from 'components/lists/settingList/SettingList';
import useCsQuery from 'queries/useCsQuery';
import { useState } from 'react';

const S = {
  Content: styled('div')`
    padding: 20px;
  `,
};

const FaqPage = () => {
  const faqResult = useCsQuery.useFaqInfiniteQuery();
  const [activeItemId, setActiveItemId] = useState<number>(0);

  const handleClickItem = (faqId: number) => {
    setActiveItemId(activeItemId === faqId ? 0 : faqId);
  };

  return (
    <InfiniteScroll useInfiniteQueryResult={faqResult}>
      <List>
        {!!faqResult.data &&
          faqResult.data.pages.map(page =>
            page.result.list.map(({ faqId, faqTitle, faqContent }) => (
              <ExpandableItem
                key={faqId}
                title={faqTitle}
                content={<S.Content dangerouslySetInnerHTML={{ __html: faqContent }} />}
                onClick={() => handleClickItem(faqId)}
                isExpanded={faqId === activeItemId}
              />
            )),
          )}
      </List>
    </InfiniteScroll>
  );
};

export default FaqPage;
