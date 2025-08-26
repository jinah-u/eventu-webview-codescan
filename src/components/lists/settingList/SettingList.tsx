import { Collapse, styled } from '@mui/material';
import { CSSProperties, PropsWithChildren, ReactNode } from 'react';
import { ReactComponent as ArrowDownIcon } from 'assets/icons/select_ico_under_arrow.svg';
import Rotate from 'components/rotate/Rotate';

interface ListProps extends PropsWithChildren {
  style?: CSSProperties;
}
interface ItemProps {
  style?: CSSProperties;
  title: ReactNode;
  onClick?: () => unknown;
}
interface ExpandableItemProps extends ItemProps {
  content: ReactNode;
  isExpanded: boolean;
}

const S = {
  List: {
    Container: styled('div')`
      display: flex;
      flex-direction: column;
    `,
  },
  Item: {
    Container: styled('div')(({ theme }) => ({
      backgroundColor: theme.palette.white.main,
      borderBottom: `1px solid ${theme.palette.black6.main}`,
      padding: 20,
    })),
    TitleContainer: styled('div')(({ theme }) => ({
      ...theme.typography.body1M,
      color: theme.palette.black90.main,
    })),
  },
  ExpandableItem: {
    Container: styled('div')(({ theme }) => ({
      borderBottom: `1px solid ${theme.palette.black6.main}`,
    })),
    Header: {
      Container: styled('div')(({ theme }) => ({
        backgroundColor: theme.palette.white.main,
        padding: 20,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      })),
      TitleContainer: styled('div')(({ theme }) => ({
        ...theme.typography.body1M,
        color: theme.palette.black90.main,
        marginRight: 16,
      })),
    },
    Content: {
      Container: styled('div')(({ theme }) => ({
        backgroundColor: theme.palette.black2.main,
        padding: 20,
      })),
    },
  },
};

export const List = (props: ListProps) => {
  return <S.List.Container {...props} />;
};

export const Item = ({ title, ...props }: ItemProps) => {
  return (
    <S.Item.Container {...props}>
      <S.Item.TitleContainer>{title}</S.Item.TitleContainer>
    </S.Item.Container>
  );
};

export const ExpandableItem = ({ title, content, isExpanded, onClick }: ExpandableItemProps) => {
  const { Container, Header, Content } = S.ExpandableItem;

  return (
    <Container onClick={onClick}>
      <Header.Container>
        <Header.TitleContainer>{title}</Header.TitleContainer>
        <Rotate isRotate={isExpanded} millis={300}>
          <ArrowDownIcon height={20} width={20} display="block" />
        </Rotate>
      </Header.Container>
      <Collapse in={isExpanded}>
        <Content.Container>{content}</Content.Container>
      </Collapse>
    </Container>
  );
};
