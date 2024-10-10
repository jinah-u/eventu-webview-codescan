import useCsQuery from 'queries/useCsQuery';
import * as S from './QnaDetail.style';
import { EventUBtn, EventUField, EventUInput, EventUTextarea } from 'components';
import { useParams } from 'react-router-dom';
import { eventUColor } from 'constants/colors';
import { QNA_STATUS_CD } from 'constants/cs';
import { useCustomNavigate } from 'hooks/useCustomNavigate';

const QnaDetailPage = () => {
  const params = useParams();
  const qnaId = Number(params.qnaId);

  const { data: qnaCategories } = useCsQuery.useGetQnaCategoriesQuery();
  const { data: qnaDetail } = useCsQuery.useGetQnaDetailQuery(qnaId);

  const isWaitingForAnswer = qnaDetail?.result.qnaStatusCd !== QNA_STATUS_CD.COMPLETED;

  const navigate = useCustomNavigate();
  const handleButtonClick = () => navigate(-1);

  return (
    <S.Container>
      {!!qnaDetail && !!qnaCategories && (
        <>
          <S.ContentContainer>
            <EventUField light title="제목">
              <EventUInput
                disabled
                value={qnaDetail.result.questionTitle}
                style={{ color: eventUColor.black90 }}
              />
            </EventUField>
            <EventUField light title="문의 유형">
              <EventUInput
                disabled
                value={
                  qnaCategories.result.list.find(
                    category => category.categoryId === qnaDetail.result.categoryId,
                  )?.categoryTitle
                }
                style={{ color: eventUColor.black90 }}
              />
            </EventUField>
            <EventUField light title="문의 내용">
              <EventUTextarea
                disabled
                value={qnaDetail.result.questionContent}
                style={{ color: eventUColor.black90 }}
              />
            </EventUField>
            {!!qnaDetail.result.answerContent && (
              <EventUField light title="문의 답변">
                <EventUTextarea
                  disabled
                  value={qnaDetail.result.answerContent}
                  style={{ color: eventUColor.black90 }}
                />
              </EventUField>
            )}
          </S.ContentContainer>
          <S.FooterContainer>
            <EventUBtn
              buttontype="primaryFilled"
              fullWidth
              disabled={isWaitingForAnswer}
              onClick={handleButtonClick}>
              {isWaitingForAnswer ? '아직 답변을 기다리고있어요' : '확인'}
            </EventUBtn>
          </S.FooterContainer>
        </>
      )}
    </S.Container>
  );
};

export default QnaDetailPage;
