import useCsQuery from 'queries/useCsQuery';
import * as S from './QnaDetail.style';
import { EventUField, EventUInput, EventUTextarea } from 'components';
import { useParams } from 'react-router-dom';
import { QNA_STATUS_CD } from 'constants/cs';
import InnerHtmlContainer from 'components/containers/InnerHtmlContainer';

const QnaDetailPage = () => {
  const params = useParams();
  const qnaId = Number(params.qnaId);

  const { data: qnaCategories } = useCsQuery.useGetQnaCategoriesQuery();
  const { data: qnaDetail } = useCsQuery.useGetQnaDetailQuery(qnaId);

  const isWaitingForAnswer = qnaDetail?.result.qnaStatusCd !== QNA_STATUS_CD.COMPLETED;
  return (
    <S.Container>
      {!!qnaDetail && !!qnaCategories && (
        <>
          <S.ContentContainer>
            <EventUField light title="제목">
              <S.EventUScrollableText>{qnaDetail.result.questionTitle}</S.EventUScrollableText>
            </EventUField>
            <EventUField light title="문의 유형">
              <EventUInput
                disabled
                value={
                  qnaCategories.result.list.find(
                    category => category.categoryId === qnaDetail.result.categoryId,
                  )?.categoryTitle
                }
              />
            </EventUField>
            <EventUField light title="문의 내용">
              <EventUTextarea disabled value={qnaDetail.result.questionContent} />
            </EventUField>
            {!!qnaDetail.result.answerContent && (
              <EventUField light title="문의 답변">
                <S.AnswerContent>
                  <InnerHtmlContainer html={qnaDetail.result.answerContent} />
                </S.AnswerContent>
              </EventUField>
            )}
          </S.ContentContainer>
          {isWaitingForAnswer && (
            <S.FooterContainer>
              <S.AnswerStatus>{'아직 답변을 기다리고있어요'}</S.AnswerStatus>
            </S.FooterContainer>
          )}
        </>
      )}
    </S.Container>
  );
};

export default QnaDetailPage;
