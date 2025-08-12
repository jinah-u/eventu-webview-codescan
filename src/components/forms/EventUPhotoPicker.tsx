import { Skeleton, styled } from '@mui/material';
// import { ReactComponent as AddIcon } from 'assets/icons/ico_add.svg';
import { ReactComponent as CancelIcon } from 'assets/icons/ico_cancel.svg';
import { ReactComponent as UploadIcon } from 'assets/icons/ico_img.svg';
import { forwardRef } from 'react';
import { EventUPhotoPickerProps } from './fromType';
import EventUTypography from 'components/typography/EventUTypography';
// import { eventUTransparent } from 'constants/colors';

const S = {
  PhotoPickerContainer: styled('div')<EventUPhotoPickerProps>`
    height: 320px;
    border: 1px solid ${props => props.theme.palette.black20.main};
    ${props => props.error && `border: 1px solid ${props.theme.palette.red.main};`}
    background-color: ${props => props.theme.palette.black2.main};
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
    object-fit: cover;
    object-position: center top;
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
    flex-direction: column;
    height: 100%;
    gap: 6px;
    text-align: center;
    align-items: center;
    justify-content: center;
  `,
  UploadIcon: styled(UploadIcon)`
    & path {
      fill: ${({ theme }) => theme.palette.black40.main};
    }
  `,
};

const EventUPhotoPicker = forwardRef<HTMLDivElement, EventUPhotoPickerProps>(
  ({ value, onClick, onChange, onBlur, isLoading, error }, ref) => {
    // const handleClickClear = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    //   event.stopPropagation();
    //   onChange && onChange('');
    // };

    return (
      <>
        <S.PhotoPickerContainer onClick={onClick} error={error} tabIndex={0} ref={ref}>
          {!isLoading && value && (
            <S.ImageContainer>
              <S.Image src={value} />
              {/*<S.CancelButtonContainer onClick={handleClickClear}>
                <S.CancelIcon />
              </S.CancelButtonContainer>*/}
            </S.ImageContainer>
          )}
          {!isLoading && !value && (
            <S.DescContainer>
              <S.UploadIcon />
              <EventUTypography typographyKey="body2M" colorKey="black40">
                이미지를 등록해주세요
              </EventUTypography>
              <div style={{ marginTop: '12px' }}>
                <EventUTypography typographyKey="body3" colorKey="black40">
                  <strong>이미지가 없는 게시물</strong>은 보상 지급 대상에서
                  <br />
                  <strong>제외</strong>되거나 <strong>삭제</strong>될 수 있어요.
                </EventUTypography>
              </div>
            </S.DescContainer>
          )}
          {isLoading && <Skeleton variant="rectangular" animation="wave" height="100%" />}
        </S.PhotoPickerContainer>
      </>
    );
  },
);

export default EventUPhotoPicker;
