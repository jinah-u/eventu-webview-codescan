import { ReactComponent as CancelIcon } from 'assets/icons/ico_cancel.svg';
import { styled } from '@mui/material';
import { Keyword } from 'types';

const Container = styled('div')<{ error?: boolean }>`
  display: flex;
  flex-direction: row-reverse;
  gap: 8px;
  align-items: center;
  width: min-content;
  height: 56px;
  border-radius: 12px;
  padding: 8px 12px;
  text-align: center;
  color: ${({ theme }) => theme.palette.black100.main};
  background-color: ${({ theme }) => theme.palette.white.main};
  border: 1px solid
    ${({ theme, error }) => (!error ? theme.palette.black20.main : theme.palette.red.main)};
`;
const CancelContainer = styled('div')`
  display: flex;
  align-items: center;
  width: 20px;
  height: 100%;
  color: ${({ theme }) => theme.palette.black40.main};
`;
const ContentContainer = styled('div')`
  display: flex;
  flex-direction: column;
  width: 100%;
`;
const TitleWrapper = styled('div')(({ theme }) => ({
  ...theme.typography.body2M,
  color: theme.palette.black100.main,
}));
const SubTitleWrapper = styled('div')(({ theme }) => ({
  ...theme.typography.body3,
  color: theme.palette.black50.main,
}));

interface KeywordInputCompletedProps {
  keyword: Keyword.Keyword;
  error?: boolean;
  onClickDelete: (keyword: Keyword.Keyword) => any;
}
const KeywordInputCompleted = ({ keyword, error, onClickDelete }: KeywordInputCompletedProps) => {
  const onClickCancel = () => {
    onClickDelete(keyword);
  };

  return (
    <Container error={error}>
      <CancelContainer>
        <CancelIcon width={20} height={20} onClick={onClickCancel} />
      </CancelContainer>
      <ContentContainer>
        <TitleWrapper>{keyword.keywordNm}</TitleWrapper>
        <SubTitleWrapper>{keyword.keywordCategoryNm}</SubTitleWrapper>
      </ContentContainer>
    </Container>
  );
};

export default KeywordInputCompleted;
