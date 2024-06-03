import { Container, styled } from '@mui/material';
import { EventUInput, EventUTypography } from 'components';
import { HTMLAttributes, useState } from 'react';
import { Event } from 'types/event';
import ChipRadio from './ChipRadio';
import { useDidMountEffect } from 'hooks/useDidMountEffect';
import { ReactComponent as CancelIcon } from 'assets/icons/ico_cancel.svg';
import { eventUColor } from 'constants/colors';
import { eventStore } from 'stores';

const S = {
  KeywordControlContainer: styled(Container)`
    white-space: nowrap;
    overflow-x: scroll;

    &::-webkit-scrollbar {
      display: none;
    }
  `,
  KeywordInputContainer: styled(Container)`
    display: flex;
    gap: 12px;
    white-space: nowrap;
    overflow-x: scroll;

    &::-webkit-scrollbar {
      display: none;
    }
  `,
  KeywordInput: styled(EventUInput)`
    text-align: center;
    width: 96px;
    height: 56px;
  `,
  KeywordInputCompleted: styled(
    ({
      keyword,
      onClickDelete,
      ...props
    }: {
      keyword: Event.Keyword;
      onClickDelete?: (item: Event.Keyword) => any;
    }) => (
      <div {...props}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            width: 20,
            height: '100%',
            color: eventUColor.black40,
          }}>
          <CancelIcon
            width={20}
            height={20}
            onClick={() => onClickDelete && onClickDelete(keyword)}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <EventUTypography typographyKey="body2M" colorKey="black100">
            {keyword.keywordNm}
          </EventUTypography>
          <EventUTypography typographyKey="body3" colorKey="black50">
            {keyword.keywordCategoryNm}
          </EventUTypography>
        </div>
      </div>
    ),
  )`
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
  `,
  CategoryContainer: styled(Container)`
    display: flex;
    gap: 8px;
    white-space: nowrap;
    overflow-x: scroll;
    margin-top: 12px;

    &::-webkit-scrollbar {
      display: none;
    }
  `,
  AddButton: styled((props: HTMLAttributes<HTMLDivElement>) => (
    <div {...props}>
      <div style={{ width: '100%' }}>
        <EventUTypography typographyKey="subHeading" colorKey="brand50">
          +
        </EventUTypography>
      </div>
    </div>
  ))`
    display: flex;
    text-align: center;
    align-items: center;
    color: ${({ theme }) => theme.palette.brand40.main};
    background-color: ${({ theme }) => theme.palette.brand5.main};
    outline: none;
    border-radius: 12px;
    min-width: 56px;
    height: 56px;
  `,
};

interface KeywordControlProps {
  value?: Event.Keyword[];
  onChange?: (v: Event.Keyword[]) => any;
  onBlur?: () => any;
}
const KeywordControl = ({ value, onChange, onBlur, ...props }: KeywordControlProps) => {
  // todo: 자동완성
  const KEYWORD_MAX = 5;
  const { keywordCategories } = eventStore();

  const [keywords, setKeywords] = useState<Event.Keyword[]>(
    (value || []).sort((a, b) => (b.displayOrder || 0) - (a.displayOrder || 0)),
  );
  const [inputValue, setInputValue] = useState<string>('');
  const [isInputOpen, setIsInputOpen] = useState<boolean>(true);

  useDidMountEffect(() => {
    onChange && onChange(keywords);
    onBlur && onBlur();
  }, [keywords.length]);

  const onClickAdd = () => {
    setIsInputOpen(true);
  };
  const onClickDeleteKeyword = (item: Event.Keyword) => {
    // 키워드 삭제
    setKeywords(
      keywords.filter(
        keyword =>
          !(
            item.keywordCategoryId === keyword.keywordCategoryId &&
            item.keywordNm === keyword.keywordNm
          ),
      ),
    );
  };
  const onChangeCategoryRadio = (e: React.ChangeEvent<HTMLInputElement>) => {
    // categoryId와 keywordNm의 묶음이 고유 값임
    const newKeyword: Event.Keyword = {
      keywordCategoryId: Number(e.target.value),
      keywordCategoryNm:
        keywordCategories.find(category => category.keywordCategoryId === Number(e.target.value))
          ?.keywordCategoryNm || '',
      keywordNm: inputValue,
    };

    if (
      !keywords.find(
        k =>
          k.keywordCategoryId === newKeyword.keywordCategoryId &&
          k.keywordNm === newKeyword.keywordNm,
      )
    ) {
      setKeywords([...keywords, newKeyword]);
      setInputValue('');
      setIsInputOpen(false);
    }
  };

  return (
    <S.KeywordControlContainer>
      <S.KeywordInputContainer>
        {keywords.map(k => (
          <S.KeywordInputCompleted
            key={`${k.keywordNm}${k.keywordCategoryId}`}
            keyword={k}
            onClickDelete={onClickDeleteKeyword}
          />
        ))}
        {isInputOpen && (
          <S.KeywordInput
            placeholder="경품 작성"
            value={inputValue}
            onChange={ev => setInputValue(ev.target.value)}
          />
        )}
        {keywords.length + (isInputOpen ? 1 : 0) < KEYWORD_MAX && (
          <S.AddButton onClick={onClickAdd} />
        )}
      </S.KeywordInputContainer>
      {inputValue && (
        <S.CategoryContainer>
          {keywordCategories
            .sort((a, b) => b.displayOrder - a.displayOrder)
            .map(c => (
              <ChipRadio
                name="keywordCategory"
                label={c.keywordCategoryNm}
                value={c.keywordCategoryId}
                onChange={onChangeCategoryRadio}
                key={c.keywordCategoryId}
              />
            ))}
        </S.CategoryContainer>
      )}
    </S.KeywordControlContainer>
  );
};

export default KeywordControl;
