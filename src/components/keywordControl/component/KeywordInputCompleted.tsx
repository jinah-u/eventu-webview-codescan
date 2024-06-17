import { Event } from 'types/event';
import { ReactComponent as CancelIcon } from 'assets/icons/ico_cancel.svg';
import { styled } from '@mui/material';
import EventUTypography from 'components/typography/EventUTypography';

const Container = styled('div')`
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
  border: 1px solid ${({ theme }) => theme.palette.black20.main};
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

interface KeywordInputCompletedProps {
  keyword: Keyword.Keyword;
  onClickDelete: (keyword: Keyword.Keyword) => any;
}
const KeywordInputCompleted = ({ keyword, onClickDelete }: KeywordInputCompletedProps) => {
  const onClickCancel = () => {
    onClickDelete(keyword);
  };

  return (
    <Container>
      <CancelContainer>
        <CancelIcon width={20} height={20} onClick={onClickCancel} />
      </CancelContainer>
      <ContentContainer>
        <EventUTypography typographyKey="body2M" colorKey="black100">
          {keyword.keywordNm}
        </EventUTypography>
        <EventUTypography typographyKey="body3" colorKey="black50">
          {keyword.keywordCategoryNm}
        </EventUTypography>
      </ContentContainer>
    </Container>
  );
};

export default KeywordInputCompleted;
