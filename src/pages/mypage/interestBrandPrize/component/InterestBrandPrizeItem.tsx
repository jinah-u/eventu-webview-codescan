import { ButtonBase, styled } from '@mui/material';
import AlertIcon from 'assets/icons/AlertIcon';
import { EventUIconBtn } from 'components';
import { eventStore } from 'stores';
import defaultImg from 'assets/images/list/default_brand_prize_img.png';

const S = {
  Container: styled('div')`
    position: relative;
    display: flex;
    gap: 12px;
    padding: 20px;
    border-bottom: 1px solid ${({ theme }) => theme.palette.black6.main};
    width: 100%;
  `,
  DescContainer: styled('div')`
    display: flex;
    flex-direction: column;
    min-width: 0;
  `,
  Image: styled('img')`
    width: 60px;
    height: 60px;
    box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.1);
    border-radius: 12px;
  `,
  SubTitle: styled('div')(({ theme }) => ({
    ...theme.typography.body2,
    color: theme.palette.black50.main,
    lineHeight: '24px',
  })),
  Title: styled('div')(({ theme }) => ({
    ...theme.typography.subHeadingB,
    color: theme.palette.black90.main,
    lineHeight: '32px',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    textOverflow: 'ellipsis',
  })),
  ButtonWrapper: styled('div')`
    position: absolute;
    top: 16px;
    right: 20px;
  `,
  ButtonActived: styled(ButtonBase)(({ theme }) => ({
    backgroundColor: theme.palette.brand50.main,
    color: theme.palette.white.main,
    borderRadius: 50,
    padding: '6px 10px',
  })),
  ButtonInActived: styled(ButtonBase)(({ theme }) => ({
    backgroundColor: theme.palette.white.main,
    color: theme.palette.black30.main,
    borderRadius: 50,
    border: `1px solid ${theme.palette.black30.main}`,
    padding: '6px 10px',
  })),
};

interface Props {
  item: Keyword.InterestKeyword;
  onClickItem: () => unknown;
  onClickButton: () => unknown;
}

export const InterestBrandPrizeItem = ({
  item: { keywordNm, keywordCategoryId, thumbnailImageUrl, interestYn },
  onClickItem,
  onClickButton,
}: Props) => {
  const { keywordCategories } = eventStore();
  const category = keywordCategories.find(el => el.keywordCategoryId === keywordCategoryId);

  return (
    <S.Container>
      <S.Image
        src={thumbnailImageUrl || category?.categoryImageUrl || defaultImg}
        onClick={onClickItem}
      />
      <S.DescContainer onClick={onClickItem}>
        <S.SubTitle>{category?.keywordCategoryNm || ''}</S.SubTitle>
        <S.Title>{keywordNm}</S.Title>
      </S.DescContainer>
      <S.ButtonWrapper>
        {interestYn === 'Y' ? (
          <S.ButtonActived onClick={onClickButton}>
            <AlertIcon />
          </S.ButtonActived>
        ) : (
          <S.ButtonInActived onClick={onClickButton}>
            <AlertIcon />
          </S.ButtonInActived>
        )}
      </S.ButtonWrapper>
    </S.Container>
  );
};
