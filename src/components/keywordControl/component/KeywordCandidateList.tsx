import { styled } from '@mui/material';
import ChipRadio from 'components/radioGroup/ChipRadio';
import { useEffect, useRef, useState } from 'react';
import { Keyword } from 'types';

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
  error?: boolean;
  onChange?: (item: Keyword.Keyword) => any;
}

const KeywordCandidateList = ({ list, error, onChange }: KeywordCandidateListProps) => {
  const [selected, setSelected] = useState<Keyword.Keyword>();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    selected && onChange && onChange(selected);
  }, [selected, onChange]);

  return (
    <Container ref={ref}>
      {list.map(item => (
        <ChipRadio
          key={`${item.keywordNm}${item.keywordCategoryId}`}
          label={item.keywordCategoryNm!}
          error={error}
          selected={item.keywordCategoryId === selected?.keywordCategoryId}
          onClick={() => setSelected(item)}
        />
      ))}
    </Container>
  );
};

export default KeywordCandidateList;
