import EventUTypography from '../../../../components/typography/EventUTypography';
import { EventUBtn, EventUChip, EventUField, EventUInput } from '../../../../components';
import {
  ChipTextWrap,
  FooterContainer,
  StepProgressBar,
  TitleContainer,
  PageContainer,
  InputContainer,
  LabelWrap,
} from '../event.write.style';
import { Controller } from 'react-hook-form';
import EventUPhotoPicker from '../../../../components/forms/EventUPhotoPicker';
import { fileUtils, parserUtils } from '../../../../utils';
import urlIcon from 'assets/icons/ico-link.png';
import imgCoin from 'assets/images/pages/event/img_coin.png';
import useEventWriteStep1 from '../hook/useEventWriteStep1';

const EventWriteStep1 = () => {
  const {
    eventId,
    isButtonEnabled,
    isNew,
    eventApplyUrlInputRef,
    eventNmInputRef,
    handleSubmit,
    uploadImages,
    control,
    trigger,
    setValue,
    setError,
    openCropBase64,
    detailFormDefaultValues: baseDefaultValues,
    UPLOAD,
    checkUrlDuplication,
  } = useEventWriteStep1();

  const renderButton = () => {
    return isNew ? (
      <EventUBtn buttontype="primaryFilled" type="submit" fullWidth disabled={!isButtonEnabled}>
        다음
      </EventUBtn>
    ) : (
      <>
        <EventUBtn buttontype="primaryFilled2" fullWidth disabled={true}>
          이전
        </EventUBtn>
        <EventUBtn buttontype="primaryFilled" type="submit" fullWidth disabled={!isButtonEnabled}>
          다음
        </EventUBtn>
      </>
    );
  };

  return (
    <PageContainer>
      <form onSubmit={handleSubmit}>
        <TitleContainer>
          <ChipTextWrap>
            <EventUTypography typographyKey="subHeadingB">
              이벤트 정보를 입력해 주세요
            </EventUTypography>
            <EventUChip
              chiptype="outlinedPoint"
              label={
                <LabelWrap>
                  <img src={imgCoin} alt="" width={18} />
                  +30P
                </LabelWrap>
              }
            />
          </ChipTextWrap>
          <EventUTypography typographyKey="body2">텍스트 입력/붙여넣기도 가능해요</EventUTypography>
        </TitleContainer>
        <InputContainer>
          <Controller
            name="eventNm"
            control={control}
            render={({ field, fieldState }) => {
              return (
                <EventUField
                  title="이벤트명"
                  light
                  descLeft={fieldState.error?.message}
                  error={!!fieldState.error}>
                  <EventUInput
                    {...field}
                    placeholder="이벤트명을 입력해 주세요"
                    maxLength={30}
                    ref={eventNmInputRef}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        eventApplyUrlInputRef.current?.focus();
                      }
                    }}
                    onBlur={() => trigger('eventNm')}
                  />
                </EventUField>
              );
            }}
          />
          <Controller
            name="eventApplyUrl"
            control={control}
            render={({ field: { value, onChange, ...field }, fieldState }) => (
              <EventUField
                title="이벤트 URL 주소"
                light
                descLeft={fieldState.error?.message}
                error={!!fieldState.error}>
                <EventUInput
                  {...field}
                  maxLength={2083}
                  placeholder="이벤트 URL 주소"
                  value={value || ''}
                  ref={eventApplyUrlInputRef}
                  inputMode="url"
                  onChange={ev => {
                    let val = ev.target.value;
                    val = parserUtils.trimSpaces(val);
                    val = val.replace(/^(https?:\/\/){1,}(https?:\/\/)/i, '$2');
                    val = val.replace(/^https?:\/\//i, match => match.toLowerCase());
                    onChange(val);
                  }}
                  onKeyDown={(e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
                    if (e.key === 'Enter') eventApplyUrlInputRef.current.blur();
                  }}
                  onBlur={async () => {
                    await trigger('eventApplyUrl');

                    let finalUrl = value || '';
                    if (finalUrl && !/^https?:\/\//i.test(finalUrl)) {
                      finalUrl = `https://${finalUrl}`;
                    }

                    const result = await checkUrlDuplication({ url: finalUrl, eventId });
                    if (result) {
                      setError('eventApplyUrl', {
                        type: 'server',
                        message: '이미 해당 주소로 등록된 이벤트가 있어요',
                      });
                    }
                  }}
                  endIcon={<img src={urlIcon} alt="url_icon" width={20} height={20} />}
                />
              </EventUField>
            )}
          />
          <Controller
            name="eventImageFile"
            control={control}
            render={({ field, fieldState }) => (
              <EventUField
                title="이미지"
                light
                descLeft={fieldState.error?.message}
                error={!!fieldState.error}>
                <EventUPhotoPicker
                  {...field}
                  isLoading={uploadImages.isPending}
                  onChange={v => {
                    if (!v) {
                      setValue('eventImageFileId', baseDefaultValues.eventImageFileId);
                      setValue(
                        'eventThumbnailImageFileId',
                        baseDefaultValues.eventThumbnailImageFileId,
                      );
                    }
                    field.onChange(v);
                  }}
                  onClick={async () => {
                    const base64 = await openCropBase64({ width: 720, height: 800 });
                    if (!base64) return;

                    const file = fileUtils.convertBase64ToFile(base64, 'eventImage');
                    const [mainResult, thumbnailResult] = await uploadImages.mutateAsync([
                      { file, ...UPLOAD.MAIN },
                      { file, ...UPLOAD.THUMBNAIL },
                    ]);

                    field.onChange(thumbnailResult.result.uri);
                    setValue('eventImageFileId', mainResult.result.fileId);
                    setValue('eventThumbnailImageFileId', thumbnailResult.result.fileId);
                  }}
                />
              </EventUField>
            )}
          />
        </InputContainer>
        <StepProgressBar variant="determinate" value={25} />
        <FooterContainer>{renderButton()}</FooterContainer>
      </form>
    </PageContainer>
  );
};

export default EventWriteStep1;
