import InfinityScroll from 'components/lists/InfinityScroll';
import useCsQuery from 'queries/useCsQuery';
import { useState } from 'react';
import { styled } from '@mui/material';
import { List, ExpandableItem } from 'components/lists/settingList/SettingList';
import { dateTimeUtils } from 'utils';
import InnerHtmlContainer from 'components/containers/InnerHtmlContainer';

const S = {
  Container: styled('div')`
    padding-bottom: 1px;
  `,
  Title: styled('div')`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-right: 16px;
  `,
  TitleText: styled('span')(({ theme }) => ({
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
  TitleDate: styled('span')(({ theme }) => ({
    ...theme.typography.body2,
    color: theme.palette.black50.main,
  })),
  Content: styled('div')``,
};

const NoticePage = () => {
  const noticeResult = useCsQuery.useNoticeInfiniteQuery();
  const [activeItemId, setActiveItemId] = useState<number>(0);

  return (
    <S.Container>
      {!!noticeResult.data && (
        <InfinityScroll useInfiniteQueryResult={noticeResult}>
          <List>
            {noticeResult.data.pages.map(page =>
              page.result.list.map(({ noticeId, noticeTitle, noticeContent, registerDtm }) => (
                <ExpandableItem
                  key={noticeId}
                  title={
                    <S.Title>
                      <S.TitleDate>{dateTimeUtils.YYYYMMDD(registerDtm)}</S.TitleDate>
                      <S.TitleText>{noticeTitle}</S.TitleText>
                    </S.Title>
                  }
                  content={
                    <S.Content>
                      <InnerHtmlContainer html={noticeContent} />
                    </S.Content>
                  }
                  isExpanded={noticeId === activeItemId}
                  onClick={() => setActiveItemId(activeItemId === noticeId ? 0 : noticeId)}
                />
              )),
            )}
          </List>
        </InfinityScroll>
      )}
    </S.Container>
  );
};

export default NoticePage;
