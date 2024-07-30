import { InfiniteScroll } from 'components';
import * as S from './Qna.style';
import { List, Item } from 'components/lists/settingList/SettingList';
import useCsQuery from 'queries/useCsQuery';
import { QNA_STATUS_CD_DATA } from 'constants/cs';
import { useEffect, useState } from 'react';
import { QnaSummary } from 'types/cs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

const QnaPage = () => {
  const navigate = useCustomNavigate();

  const [qnaList, setQnaList] = useState<QnaSummary[]>([]);
  const qnaResult = useCsQuery.useQnaInfiniteQuery();

  useEffect(() => {
    if (qnaResult.data) {
      const newList = qnaResult.data.pages.reduce(
        (acc, page) => [...acc, ...page.result.list],
        [] as QnaSummary[],
      );
      setQnaList(newList);
    }
  }, [qnaResult.data]);

  const handleClickQna = (qnaId: number) => {
    navigate(`/mypage/setting/qna/${qnaId}`);
  };
  const handleClickRegisterButton = () => {
    navigate('/mypage/setting/qna/0');
  };

  return (
    <S.Container>
      {!qnaResult.isLoading && (
        <>
          {!!qnaResult.data && (
            <>
              <>
                {qnaList.length > 0 && (
                  <InfiniteScroll useInfiniteQueryResult={qnaResult}>
                    <List style={{ marginBottom: 64 }}>
                      {qnaList.length > 0 &&
                        qnaList.map(({ qnaId, qnaStatusCd, questionTitle }) => (
                          <Item
                            key={qnaId}
                            onClick={() => handleClickQna(qnaId)}
                            title={
                              <S.Title>
                                <S.TitleText>{questionTitle}</S.TitleText>
                                <S.StatusText qnaStatusCd={qnaStatusCd}>
                                  {QNA_STATUS_CD_DATA[qnaStatusCd].label}
                                </S.StatusText>
                              </S.Title>
                            }
                          />
                        ))}
                    </List>
                  </InfiniteScroll>
                )}
              </>
              {qnaList.length === 0 && (
                <S.NoResultContainer>
                  <S.NoResultContentContainer>
                    <S.NoResultWriteIcon />
                    문의한 내용이 없어요
                  </S.NoResultContentContainer>
                </S.NoResultContainer>
              )}
            </>
          )}
        </>
      )}
      <S.FooterContainer>
        <S.BottomButton buttontype="primaryFilled" onClick={handleClickRegisterButton}>
          문의하기
        </S.BottomButton>
      </S.FooterContainer>
    </S.Container>
  );
};

export default QnaPage;
