import { styled } from '@mui/material';
import EventUBtn from 'components/buttons/BasicBtn';
import { PropsWithChildren, ReactNode } from 'react';

interface ListContainerProps {
  title: ReactNode;
  bottomBtnTitle?: string;
  bottomBtnOnClick?: () => void;
  bottomBtnDisabled?: boolean;
  isPadding?: boolean;
}
const Container = styled('div')<Pick<ListContainerProps, 'isPadding'>>(({ isPadding }) => ({
  padding: isPadding ? '0 20px' : '0 0 0 20px',
}));
const BtnContainer = styled('div')({ textAlign: 'center' });
const ListContainer = ({
  title,
  children,
  bottomBtnTitle,
  bottomBtnOnClick,
  bottomBtnDisabled,
  isPadding,
}: PropsWithChildren<ListContainerProps>) => {
  return (
    <Container isPadding={isPadding}>
      {title}
      {children}
      {bottomBtnTitle && bottomBtnOnClick && (
        <BtnContainer>
          <EventUBtn
            buttontype="secondaryOutlineBrand50"
            disabled={bottomBtnDisabled}
            onClick={bottomBtnOnClick}>
            {bottomBtnTitle}
          </EventUBtn>
        </BtnContainer>
      )}{' '}
    </Container>
  );
};
export default ListContainer;
