import { styled } from '@mui/material';
import { ArrowIcon } from 'assets/icons/ArrowIcon';
import { PropsWithChildren, ReactNode } from 'react';

const S = {
  List: {
    Container: styled('div')({}),
  },
  Header: {
    Container: styled('div')(() => ({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12,
    })),
    Title: styled('span')(({ theme }) => ({
      ...theme.typography.subHeadingB,
      color: theme.palette.black90.main,
      display: 'flex',
      alignItems: 'center',
      gap: 2,
    })),
    TitleIcon: styled('div')(({ theme }) => ({
      width: '24px',
      height: '24px',
      svg: {
        width: 24,
        height: 24,
      },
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

interface HomeListHeaderProps {
  title: ReactNode;
  titleIcon?: ReactNode;
  link?: ReactNode;
  onClickTitle?: () => void;
  onClickLink?: () => void;
  style?: React.CSSProperties;
}
export const HomeListHeader = ({
  title,
  titleIcon,
  link,
  onClickTitle,
  onClickLink,
  style,
}: HomeListHeaderProps) => {
  return (
    <S.Header.Container>
      <S.Header.Title onClick={onClickTitle} style={style}>
        <div>{title}</div>
        <S.Header.TitleIcon>{titleIcon}</S.Header.TitleIcon>
      </S.Header.Title>
      {!!link && (
        <S.Header.Link onClick={onClickLink}>
          <div>{link}</div>
          <ArrowIcon width={12} height={12} />
        </S.Header.Link>
      )}
    </S.Header.Container>
  );
};

interface HomeListProps extends PropsWithChildren {
  style?: React.CSSProperties;
}
export const HomeList = ({ children, style }: HomeListProps) => {
  return <S.List.Container style={style}>{children}</S.List.Container>;
};
