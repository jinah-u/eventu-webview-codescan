import { styled } from '@mui/material';
import { ArrowIcon } from 'assets/icons/ArrowIcon';
import { PropsWithChildren, ReactNode } from 'react';

const S = {
  Container: styled('div')({}),
  Header: {
    Container: styled('div')(() => ({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px',
      marginBottom: 12,
    })),
    Title: styled('span')(({ theme }) => ({
      ...theme.typography.subHeadingB,
      color: theme.palette.black90.main,
      display: 'flex',
      alignItems: 'center',
      gap: 4,
    })),
    Link: styled('span')(({ theme }) => ({
      ...theme.typography.body3M,
      color: theme.palette.black50.main,
      display: 'flex',
      alignItems: 'center',
      gap: 2,
    })),
  },
};

interface HomeListContainerProps extends PropsWithChildren {
  title: ReactNode;
  titleIcon?: ReactNode;
  link?: ReactNode;
  onClickTitle?: () => void;
  onClickLink?: () => void;
}

const HomeListContainer = ({
  title,
  titleIcon,
  link,
  onClickTitle,
  onClickLink,
  children,
}: HomeListContainerProps) => {
  return (
    <S.Container>
      <S.Header.Container>
        <S.Header.Title onClick={onClickTitle}>
          <div>{title}</div>
          {titleIcon}
        </S.Header.Title>
        {!!link && (
          <S.Header.Link onClick={onClickLink}>
            <div>{link}</div>
            <ArrowIcon width={12} height={12} />
          </S.Header.Link>
        )}
      </S.Header.Container>
      {children}
    </S.Container>
  );
};
export default HomeListContainer;
