import { Skeleton, styled } from '@mui/material';
import { ReactComponent as AddIcon } from 'assets/icons/ico_add.svg';
import { ReactComponent as CancelIcon } from 'assets/icons/ico_cancel.svg';
import { EventUPhotoPickerProps } from './fromType';
import EventUTypography from 'components/typography/EventUTypography';
import { useDidMountEffect } from 'hooks/useDidMountEffect';
import { forwardRef } from 'react';

const S = {
  PhotoPickerContainer: styled('div')<EventUPhotoPickerProps>`
    height: 200px;
    border: 1px solid ${props => props.theme.palette.black20.main};
    ${props => props.error && `border: 1px solid ${props.theme.palette.red.main};`}
    border-radius: 16px;

    &:focus {
      border: 1px solid ${({ theme }) => theme.palette.brand50.main};
    }
  `,
  ImageContainer: styled('div')`
    position: relative;
    width: inherit;
    height: inherit;
  `,
  Image: styled('img')`
    width: 100%;
    height: 100%;
    padding-bottom: 2px;
    border-radius: 16px;
    object-fit: cover;
  `,
  CancelButtonContainer: styled('div')`
    position: absolute;
    top: 10px;
    right: 10px;
  `,
  CancelIcon: styled(CancelIcon)``,
  DescContainer: styled('div')`
    display: flex;
    height: 100%;
    text-align: center;
    align-items: center;
    justify-content: center;
  `,
  AddIcon: styled(AddIcon)``,
};

const EventUPhotoPicker = forwardRef<HTMLDivElement, EventUPhotoPickerProps>(
  ({ value, onClick, onChange, onBlur, isLoading, error }, ref) => {
    const handleClickClear = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      event.stopPropagation();
      onChange && onChange('');
    };

    useDidMountEffect(() => {
      onBlur && onBlur();
    }, [value]);

    return (
      <S.PhotoPickerContainer onClick={onClick} error={error} tabIndex={0} ref={ref}>
        {!isLoading && value && (
          <S.ImageContainer>
            <S.Image src={value} />
            <S.CancelButtonContainer onClick={handleClickClear}>
              <S.CancelIcon />
            </S.CancelButtonContainer>
          </S.ImageContainer>
        )}
        {!isLoading && !value && (
          <S.DescContainer>
            <EventUTypography typographyKey="body1" colorKey="black40">
              <S.AddIcon />
              <div>이미지 등록하기</div>
            </EventUTypography>
          </S.DescContainer>
        )}
        {isLoading && <Skeleton variant="rectangular" animation="wave" height="100%" />}
      </S.PhotoPickerContainer>
    );
  },
);

export default EventUPhotoPicker;
