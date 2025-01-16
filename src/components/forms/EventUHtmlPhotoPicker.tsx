import { Skeleton, styled } from '@mui/material';
import { ReactComponent as AddIcon } from 'assets/icons/ico_add.svg';
import { ReactComponent as CancelIcon } from 'assets/icons/ico_cancel.svg';
import { forwardRef, useId } from 'react';
import { EventUPhotoPickerProps } from './fromType';
import EventUTypography from 'components/typography/EventUTypography';
import { fileUtils } from 'utils';

const S = {
  PhotoPickerContainer: styled('div')<EventUPhotoPickerProps>`
    height: 144px;
    border: 1px solid ${props => props.theme.palette.black20.main};
    ${props => props.error && `border: 1px solid ${props.theme.palette.red.main};`}
    border-radius: 16px;
    overflow: hidden;
    isolation: isolate;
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
    object-fit: cover;
    object-position: top;
  `,
  CancelButtonContainer: styled('div')`
    position: absolute;
    top: 10px;
    right: 10px;
  `,
  CancelIcon: styled(CancelIcon)`
    fill: ${({ theme }) => theme.palette.black40.main};
  `,
  DescContainer: styled('label')`
    display: flex;
    height: 100%;
    text-align: center;
    align-items: center;
    justify-content: center;
  `,
  AddIcon: styled(AddIcon)`
    fill: ${({ theme }) => theme.palette.black40.main};
  `,
};

const EventUHtmlPhotoPicker = forwardRef<HTMLDivElement, EventUPhotoPickerProps>(
  ({ value, onChange, onBlur, isLoading, error }, ref) => {
    const handleClickClear = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      event.stopPropagation();
      onChange && onChange('');
      onBlur && onBlur();
    };

    const uniqueId = useId();

    return (
      <>
        <S.PhotoPickerContainer error={error} tabIndex={0} ref={ref}>
          {!isLoading && value && (
            <S.ImageContainer>
              <S.Image src={value} />
              <S.CancelButtonContainer onClick={handleClickClear}>
                <S.CancelIcon />
              </S.CancelButtonContainer>
            </S.ImageContainer>
          )}
          {!isLoading && !value && (
            <>
              <S.DescContainer htmlFor={uniqueId}>
                <EventUTypography typographyKey="body1" colorKey="black40">
                  <S.AddIcon />
                  <div>이미지 등록하기</div>
                </EventUTypography>
              </S.DescContainer>
              <input
                type="file"
                id={uniqueId}
                accept="image/*"
                style={{ display: 'none' }}
                onChange={async ({ target: { files } }) => {
                  const file = files && files[0];
                  if (!file) return;
                  const dataString = await fileUtils.convertFileToBase64(file);
                  onChange && onChange(dataString);
                  onBlur && onBlur();
                }}
              />
            </>
          )}
          {isLoading && <Skeleton variant="rectangular" animation="wave" height="100%" />}
        </S.PhotoPickerContainer>
      </>
    );
  },
);

export default EventUHtmlPhotoPicker;
