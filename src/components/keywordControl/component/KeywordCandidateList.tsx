import { styled } from '@mui/material';
import ChipRadio from 'components/radioGroup/ChipRadio';
import { useEffect, useState } from 'react';
import { Event } from 'types/event';

const Container = styled('div')`
  display: flex;
  gap: 8px;
  white-space: nowrap;
  overflow-x: scroll;
  margin-top: 12px;

  &::-webkit-scrollbar {
    display: none;
  }
`;

interface KeywordCandidateListProps {
  list: Keyword.Keyword[];
  onChange?: (item: Keyword.Keyword) => any;
}

const KeywordCandidateList = ({ list, onChange }: KeywordCandidateListProps) => {
  const [selected, setSelected] = useState<Keyword.Keyword>();

  useEffect(() => {
    selected && onChange && onChange(selected);
  }, [selected, onChange]);

  return (
    <Container>
      {list.map(item => (
        <ChipRadio
          key={`${item.keywordNm}${item.keywordCategoryId}`}
          label={item.keywordCategoryNm}
          selected={item.keywordCategoryId === selected?.keywordCategoryId}
          onClick={() => setSelected(item)}
        />
      ))}
    </Container>
  );
};

export default KeywordCandidateList;
