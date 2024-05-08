import { styled } from '@mui/material';
import { ReactComponent as AddIcon } from 'assets/icons/ico_add.svg';
import { ReactComponent as CancelIcon } from 'assets/icons/ico_cancel.svg';
import { useState } from 'react';
import { EventUPhotoFrameProps } from './fromType';
import EventUTypography from 'components/typography/EventUTypography';

const S = {
  PhotoFrameContainer: styled('div')<EventUPhotoFrameProps>`
    height: 200px;
    border: 1px solid ${props => props.theme.palette.black20.main};
    ${props => props.error && `border: 1px solid ${props.theme.palette.red.main};`}
    border-radius: 16px;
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
  CancelIcon: styled(CancelIcon)`
    fill: ${({ theme }) => theme.palette.black40.main};
  `,
  DescContainer: styled('div')`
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

const EventUPhotoFrame = ({ value, onChange, onBlur, error }: EventUPhotoFrameProps) => {
  const [image, setImage] = useState<string>(value || '');

  const handleClickPhotoFrame = () => {
    // todo: native 호출
    const imageBlobFromNative =
      'data:image/jpg;base64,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';
    setImage(imageBlobFromNative);
    onChange && onChange(imageBlobFromNative);
    onBlur && onBlur();
  };
  const handleClickClear = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    event.stopPropagation();
    setImage('');
    onChange && onChange('');
    onBlur && onBlur();
  };

  return (
    <>
      <S.PhotoFrameContainer onClick={handleClickPhotoFrame} error={error}>
        {image && (
          <S.ImageContainer>
            <S.Image src={image} />
            <S.CancelButtonContainer onClick={handleClickClear}>
              <S.CancelIcon />
            </S.CancelButtonContainer>
          </S.ImageContainer>
        )}
        {!image && (
          <S.DescContainer>
            <EventUTypography typographyKey="body1" colorKey="black40">
              <S.AddIcon />
              <div>이미지 등록하기</div>
            </EventUTypography>
          </S.DescContainer>
        )}
      </S.PhotoFrameContainer>
    </>
  );
};

export default EventUPhotoFrame;
