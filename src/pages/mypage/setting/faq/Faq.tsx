import { EventUBtn, EventUTypography, InfiniteScroll } from 'components';
import { List, ExpandableItem } from 'components/lists/settingList/SettingList';
import useCsQuery from 'queries/useCsQuery';
import { useState } from 'react';

import { useCustomNavigate } from 'hooks/useCustomNavigate';
import * as S from './Faq.style';
import InnerHtmlContainer from 'components/containers/InnerHtmlContainer';
import speechBubbleQuestionMark from 'assets/images/pages/faq/speech-bubble-with-question-mark.png';

const FaqPage = () => {
  const navigate = useCustomNavigate();

  const faqResult = useCsQuery.useFaqInfiniteQuery();
  const [activeItemId, setActiveItemId] = useState<number>(0);

  const handleClickItem = (faqId: number) => {
    setActiveItemId(activeItemId === faqId ? 0 : faqId);
  };
  const handleClickQnaButton = () => {
    navigate(`/mypage/setting/qna`);
  };

  return (
    <S.Container>
      {!!faqResult.data && (
        <>
          {faqResult.data.pages[0]?.result.list.length > 0 && (
            <S.FaqContainer>
              <InfiniteScroll useInfiniteQueryResult={faqResult}>
                <List>
                  {faqResult.data.pages.map(page =>
                    page.result.list.map(({ faqId, faqTitle, faqContent }) => (
                      <ExpandableItem
                        key={faqId}
                        title={
                          <S.Title>
                            <S.TitleText>{faqTitle}</S.TitleText>
                          </S.Title>
                        }
                        content={
                          <S.Content>
                            <InnerHtmlContainer html={faqContent} />
                          </S.Content>
                        }
                        onClick={() => handleClickItem(faqId)}
                        isExpanded={faqId === activeItemId}
                      />
                    )),
                  )}
                </List>
              </InfiniteScroll>
            </S.FaqContainer>
          )}

          {faqResult.data.pages[0]?.result.list.length === 0 && (
            <S.EmptyContainer>
              <S.EmptyImage src={speechBubbleQuestionMark} />
              <EventUTypography typographyKey="body1" colorKey="black50">
                자주 찾는 답변을 준비중이에요
              </EventUTypography>
            </S.EmptyContainer>
          )}
        </>
      )}

      {faqResult.data &&
        faqResult.data.pages.length > 0 &&
        faqResult.data.pages[0].result.list.length > 0 && (
          <S.QnaButtonContainer>
            <EventUTypography typographyKey="body3M" colorKey="black50">
              원하는 답변을 찾지 못하셨나요?
            </EventUTypography>
            <EventUBtn fullWidth buttontype="primaryFilled" onClick={handleClickQnaButton}>
              1:1문의 이용하기
            </EventUBtn>
          </S.QnaButtonContainer>
        )}

      {faqResult.data &&
        faqResult.data.pages.length > 0 &&
        faqResult.data.pages[0].result.list.length === 0 && (
          <S.EmptyQnaButtonContainer>
            <EventUTypography typographyKey="body3M" colorKey="black50">
              원하는 답변을 찾지 못하셨나요?
            </EventUTypography>
            <EventUBtn fullWidth buttontype="primaryFilled" onClick={handleClickQnaButton}>
              1:1문의 이용하기
            </EventUBtn>
          </S.EmptyQnaButtonContainer>
        )}
    </S.Container>
  );
};

export default FaqPage;
