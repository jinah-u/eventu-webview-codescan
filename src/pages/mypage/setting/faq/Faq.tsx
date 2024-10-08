import { styled } from '@mui/material';
import { EventUBtn, InfiniteScroll } from 'components';
import { List, ExpandableItem } from 'components/lists/settingList/SettingList';
import useCsQuery from 'queries/useCsQuery';
import { useState } from 'react';
import { ReactComponent as PenIcon } from 'assets/icons/ico_pen.svg';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { FixedBottomContainer } from 'components/containers/FixedContainer';

const S = {
  Container: styled('div')``,
  Content: styled('div')``,
  QnaButton: styled(EventUBtn)(({ theme }) => ({
    ...theme.typography.body1B,
    backgroundColor: theme.palette.white.main,
    position: 'absolute',
    bottom: 20,
    right: 16,
    borderRadius: 40,
    padding: '12px 16px 12px 20px',
    gap: 4,
    ':hover': {
      backgroundColor: theme.palette.white.main,
    },
  })),
  PenIcon: styled(PenIcon)(() => ({
    width: 20,
    height: 20,
    display: 'block',
  })),
};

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
                  title={faqTitle}
                  content={<S.Content dangerouslySetInnerHTML={{ __html: faqContent }} />}
                  onClick={() => handleClickItem(faqId)}
                  isExpanded={faqId === activeItemId}
                />
              )),
            )}
        </List>
      </InfiniteScroll>
      <FixedBottomContainer>
        <S.QnaButton buttontype="primaryOutline" onClick={handleClickQnaButton}>
          1:1 문의
          <S.PenIcon />
        </S.QnaButton>
      </FixedBottomContainer>
    </S.Container>
  );
};

export default FaqPage;
