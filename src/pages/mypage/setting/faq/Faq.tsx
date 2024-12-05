import { InfiniteScroll } from 'components';
import { List, ExpandableItem } from 'components/lists/settingList/SettingList';
import useCsQuery from 'queries/useCsQuery';
import { useState } from 'react';

import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { FixedBottomContainer } from 'components/containers/FixedContainer';
import * as S from './Faq.style';
import InnerHtmlContainer from 'components/containers/InnerHtmlContainer';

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
      <InfiniteScroll useInfiniteQueryResult={faqResult}>
        <List>
          {!!faqResult.data &&
            faqResult.data.pages.map(page =>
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
      <FixedBottomContainer style={{ border: 0 }}>
        <S.QnaButton buttontype="primaryOutline" onClick={handleClickQnaButton}>
          1:1 문의
          <S.PenIcon />
        </S.QnaButton>
      </FixedBottomContainer>
    </S.Container>
  );
};

export default FaqPage;
