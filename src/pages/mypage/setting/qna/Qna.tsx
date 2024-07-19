import { InfiniteScroll } from 'components';
import * as S from './Qna.style';
import { List, Item } from 'components/lists/settingList/SettingList';
import useCsQuery from 'queries/useCsQuery';
import { QNA_STATUS_CD_DATA } from 'constants/cs';

const QnaPage = () => {
  const qnaResult = useCsQuery.useQnaInfiniteQuery();

  return (
    <S.Container>
      <InfiniteScroll useInfiniteQueryResult={qnaResult}>
        {!!qnaResult.data &&
          qnaResult.data.pages.map(page =>
            page.result.list.map(({ qnaId, qnaStatusCd, questionTitle }) => (
              <Item
                key={qnaId}
                title={
                  <S.Title>
                    <S.TitleText>{questionTitle}</S.TitleText>
                    <S.StatusText qnaStatusCd={qnaStatusCd}>
                      {QNA_STATUS_CD_DATA[qnaStatusCd].label}
                    </S.StatusText>
                  </S.Title>
                }
              />
            )),
          )}
      </InfiniteScroll>
      <List></List>
    </S.Container>
  );
};

export default QnaPage;
