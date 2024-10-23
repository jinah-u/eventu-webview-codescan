import { useEffect, useRef, useState } from 'react';
import {
  EventUBtn,
  EventUCheckbox,
  EventUDatePicker,
  EventUField,
  EventUInput,
  EventUSelect,
  EventUTextarea,
} from 'components';
import EventWriteCard from 'components/cards/EventWriteCard';
import { Controller, SubmitHandler, useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Event } from 'types';
import * as S from './Detail.style';
import {
  applyUrlApiSchema,
  banWordApiSchema,
  detailFormSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
  detailFormStep3Schema,
} from './schema';
import { eventStore, snackbarStore } from 'stores';
import ChipRadio from '../../../components/radioGroup/ChipRadio';
import EventUHtmlSelect from 'components/forms/EventUHtmlSelect';
import EventUHtmlDatePicker from 'components/forms/EventUHtmlDatePicker';
import EventUHtmlPhotoPicker from 'components/forms/EventUHtmlPhotoPicker';
import { ObjectSchema, ValidationError } from 'yup';
import useEventQuery from 'queries/useEventQuery';
import EventUPhotoPicker from 'components/forms/EventUPhotoPicker';
import { PostMessageService } from 'services';
import { dateTimeUtils, fileUtils, parserUtils } from 'utils';
import useDetailFormModal from './hook/useEventWriteModal';
import useImgCrop from 'hooks/useImgCrop.hook';
import KeywordControl from 'components/keywordControl/KeywordControl';
import { useParams, useSearchParams } from 'react-router-dom';
import { detailFormDefaultValues as defaultValues, UPLOAD } from 'constants/eventWrite';
import { Box } from '@mui/material';
import { useTempSave } from 'hooks/useTempSave.hook';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import dayjs from 'dayjs';
import { TERMS_CD } from 'constants/cs';
import { AnnouncementTypeButton } from './component/form-control/AnnouncementTypeButton';

type Form = Event.Write.DetailFormValues;

const EventWriteDetailPage = () => {
  const [searchParams] = useSearchParams();
  const pathParams = useParams();
  const navigate = useCustomNavigate();

  const eventId = Number(pathParams.eventId) || 0;
  const isNew = eventId === 0;
  const initValues = parserUtils.decode<Form>(searchParams.get('initValues')) || {};

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const msgService = new PostMessageService();
  const { openCropBase64 } = useImgCrop(msgService);
  const {
    openSelectEventApplyTypeId,
    openDatePicker,
    openConfirmRegister,
    openAlertRegisterComplete,
    openConfirmModify,
    openAlertModifyComplete,
    openConfirmOnBackPress,
    openAlertError,
  } = useDetailFormModal(msgService);
  const tempSave = useTempSave(msgService);
  const { openToSnackbar } = snackbarStore();
  const { announcementTypes, applyTypes, applyPlatforms } = eventStore();

  const [shouldBlock, setShouldBlock] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(1);

  const getSchemaByStep = (step: number) => {
    if (step === 1) return detailFormStep1Schema as ObjectSchema<Form>;
    if (step === 2) return detailFormStep2Schema as ObjectSchema<Form>;
    return detailFormSchema;
  };

  const registerEvent = useEventQuery.useRegisterEventQuery();
  const modifyEvent = useEventQuery.useModifyEventQuery();
  const uploadImages = useEventQuery.useUploadEventImagesQuery();

  const { control, handleSubmit, setError, setValue, clearErrors } = useForm<Form>({
    resolver: yupResolver(getSchemaByStep(currentStep)),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: { ...defaultValues, ...initValues },
    shouldFocusError: false,
  });
  const watchValues = useWatch<Form>({ control });
  const isInitialMount = useRef<boolean>(true);

  const onFormValid: SubmitHandler<Form> = async submitValues => {
    // 서버 유효성 검증
    let fieldName: keyof Form | null;
    try {
      if ([1, 3].includes(currentStep)) {
        if (initValues.eventApplyUrl !== submitValues.eventApplyUrl) {
          fieldName = 'eventApplyUrl';
          await applyUrlApiSchema.validate(submitValues[fieldName]);
        }
        fieldName = 'eventHost';
        await banWordApiSchema.validate(submitValues[fieldName]);
      }
      if ([2, 3].includes(currentStep)) {
        fieldName = 'eventNm';
        await banWordApiSchema.validate(submitValues[fieldName]);
        fieldName = 'eventHint';
        await banWordApiSchema.validate(submitValues[fieldName]);
        fieldName = 'eventContent';
        await banWordApiSchema.validate(submitValues[fieldName]);
      }
      if (currentStep === 3) {
        fieldName = 'keywordList';
        await banWordApiSchema.validate(
          submitValues[fieldName].map(keyword => keyword.keywordNm).join('\n'),
        );
      }
    } catch (error) {
      if (error instanceof ValidationError) {
        setError(fieldName, { message: error.message });
        return onFormInvalid({ [fieldName]: fieldName });
      } else {
        throw error;
      }
    }

    // 최종 제출이 아니면 다음 스탭으로 이동
    if (currentStep < 3) {
      return setCurrentStep(currentStep + 1);
    }

    // 등록
    if (isNew) {
      const isConfirm = await openConfirmRegister();
      isConfirm &&
        registerEvent
          .mutateAsync({ formValues: submitValues })
          .then(async result => {
            setShouldBlock(false);
            await tempSave.clear();
            await openAlertRegisterComplete();
            navigate(`/event/${result.eventId}`, { replace: true });
          })
          .catch(ex => {
            openAlertError(ex.message);
          });
    }
    // 수정
    else {
      const isConfirm = await openConfirmModify();
      isConfirm &&
        modifyEvent
          .mutateAsync({ eventId, formValues: submitValues })
          .then(async () => {
            setShouldBlock(false);
            await openAlertModifyComplete();
            navigate(-1);
          })
          .catch(async ex => {
            openAlertError(ex.message);
          });
    }
  };

  const onFormInvalid = (invalidFields: unknown) => {
    openToSnackbar('필수 항목을 확인해주세요');
    const firstField = Object.keys(invalidFields as object)[0] as keyof Form;
    if (Object.keys(detailFormStep1Schema.fields).includes(firstField)) setCurrentStep(1);
    else if (Object.keys(detailFormStep2Schema.fields).includes(firstField)) setCurrentStep(2);
    else if (Object.keys(detailFormStep3Schema.fields).includes(firstField)) setCurrentStep(3);
  };

  const handleClickCardHeader = (clickedIndex: number) => {
    setCurrentStep(clickedIndex === currentStep ? 0 : clickedIndex);
  };

  // 임시 저장
  useEffect(() => {
    const onReceiveTempSave = async () => {
      const result = await tempSave.set(watchValues as Form);
      !!result && setShouldBlock(false);
      !!result
        ? openToSnackbar('임시 저장이 완료되었어요')
        : openToSnackbar('잠시 후 다시 시도해주세요');
    };

    window.addEventListener('temp-save', onReceiveTempSave);
    return () => window.removeEventListener('temp-save', onReceiveTempSave);
  }, [watchValues, tempSave, openToSnackbar]);

  // 뒤로가기 방어
  useEffect(() => {
    if (!shouldBlock) return;

    const onReceiveWannaGoBack = async () => {
      msgService.postMessage({ type: 'dont-go-back', payload: null });
      const isConfirm = await openConfirmOnBackPress(isNew);
      if (isConfirm) {
        setShouldBlock(false);
        navigate(-1);
      }
    };

    window.addEventListener('wanna-go-back', onReceiveWannaGoBack);
    return () => window.removeEventListener('wanna-go-back', onReceiveWannaGoBack);
  }, [isNew, shouldBlock, navigate, openConfirmOnBackPress, msgService]);

  // 최초 진입 이후 폼 내용 변경 시 block
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
    } else {
      setShouldBlock(true);
    }
  }, [watchValues]);

  return (
    <S.PageContainer>
      <form onSubmit={handleSubmit(onFormValid, onFormInvalid)}>
        <S.FormContentContainer>
          <EventWriteCard
            title="기본 정보 입력"
            cardIndex={1}
            isExpanded={currentStep === 1}
            onClickHeader={handleClickCardHeader}>
            <Controller
              name="eventApplyUrl"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 중복 확인"
                  light
                  descLeft={error?.message}
                  error={!!error}>
                  <EventUTextarea
                    {...field}
                    disabled={isNew}
                    error={!!error}
                    onFocus={() => clearErrors('eventApplyUrl')}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventApplyPlatformId"
              control={control}
              render={({ field: { value, ref, onChange, ...field }, fieldState: { error } }) => (
                <EventUField light descLeft={error?.message} error={!!error}>
                  <S.ApplyPlatformInputContainer>
                    {applyPlatforms
                      .filter(e => e.displayYn === 'Y')
                      .map((e, i) => (
                        <ChipRadio
                          {...field}
                          onChange={ev => onChange(Number(ev.target.value))}
                          key={e.value}
                          label={e.label}
                          value={e.value}
                          checked={String(e.value) === String(value)}
                          error={!!error}
                          ref={i === 0 ? ref : undefined}
                          onClick={() => clearErrors('eventApplyPlatformId')}
                        />
                      ))}
                  </S.ApplyPlatformInputContainer>
                </EventUField>
              )}
            />
            <Controller
              name="eventHost"
              control={control}
              render={({ field: { onChange, ...field }, fieldState: { error } }) => (
                <EventUField title="이벤트 주최사" light descLeft={error?.message} error={!!error}>
                  <EventUInput
                    {...field}
                    placeholder="이벤트를 진행하는 기업/업체명"
                    error={!!error}
                    onChange={ev => onChange(parserUtils.trimSpecialChars(ev.target.value))}
                    maxLength={15}
                    onFocus={() => clearErrors('eventHost')}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventImageFile"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <EventUField light descLeft={error?.message} error={!!error}>
                  {msgService.isWebView && (
                    <EventUPhotoPicker
                      {...field}
                      isLoading={uploadImages.isPending}
                      onChange={v => {
                        if (!v) {
                          setValue('eventImageFileId', defaultValues.eventImageFileId);
                          setValue(
                            'eventThumbnailImageFileId',
                            defaultValues.eventThumbnailImageFileId,
                          );
                        }
                        field.onChange(v);
                      }}
                      onClick={async () => {
                        clearErrors('eventImageFile');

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
                      error={!!error}
                    />
                  )}
                  {!msgService.isWebView && (
                    <EventUHtmlPhotoPicker
                      {...field}
                      isLoading={uploadImages.isPending}
                      onChange={async base64 => {
                        if (!base64) {
                          return field.onChange('');
                        }
                        const file = fileUtils.convertBase64ToFile(base64, `eventImage`);

                        const [mainResult, thumbnailResult] = await uploadImages.mutateAsync([
                          { file, ...UPLOAD.MAIN },
                          { file, ...UPLOAD.THUMBNAIL },
                        ]);

                        field.onChange(thumbnailResult.result.uri);
                        setValue('eventImageFileId', mainResult.result.fileId);
                        setValue('eventThumbnailImageFileId', thumbnailResult.result.fileId);
                      }}
                      onClick={() => clearErrors('eventImageFile')}
                      error={!!error}
                    />
                  )}
                </EventUField>
              )}
            />
            <Controller
              name="eventImageFileId"
              control={control}
              render={({ field: { value } }) => <EventUInput value={value} hidden readOnly />}
            />
            <Controller
              name="eventThumbnailImageFileId"
              control={control}
              render={({ field: { value } }) => <EventUInput value={value} hidden readOnly />}
            />
            <Controller
              name="eventApplyTypeId"
              control={control}
              render={({ field: { value, ...field }, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 응모 방법"
                  light
                  descLeft={error?.message}
                  error={!!error}>
                  {msgService.isWebView && (
                    <EventUSelect
                      {...field}
                      placeholder={applyTypes.find(type => type.value === value)?.label}
                      selected={!!value}
                      onClick={async () => {
                        clearErrors('eventApplyTypeId');

                        const result = await openSelectEventApplyTypeId(applyTypes, value);
                        field.onChange(result);
                      }}
                      error={!!error}
                    />
                  )}
                  {!msgService.isWebView && (
                    <EventUHtmlSelect
                      {...field}
                      options={applyTypes}
                      value={value}
                      onClick={() => clearErrors('eventApplyTypeId')}
                      error={!!error}
                    />
                  )}
                </EventUField>
              )}
            />
          </EventWriteCard>
          <EventWriteCard
            title="이벤트 정보"
            cardIndex={2}
            isExpanded={currentStep === 2}
            onClickHeader={handleClickCardHeader}>
            <Controller
              name="eventNm"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <EventUField title="이벤트명" light descLeft={error?.message} error={!!error}>
                  <EventUInput
                    {...field}
                    placeholder="이벤트 제목을 작성해주세요"
                    error={!!error}
                    maxLength={30}
                    onFocus={() => clearErrors('eventNm')}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventHint"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <EventUField title="이벤트 설명" light descLeft={error?.message} error={!!error}>
                  <EventUInput
                    {...field}
                    placeholder="정답 또는 힌트를 작성해주세요"
                    error={!!error}
                    maxLength={30}
                    onFocus={() => clearErrors('eventHint')}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventContent"
              control={control}
              render={({ field: { value, ...field }, fieldState: { error } }) => (
                <EventUField
                  light
                  descLeft={error?.message}
                  error={!!error}
                  descRight={`${value ? value.length : 0}/${300}`}>
                  <EventUTextarea
                    {...field}
                    placeholder="이벤트 설명과 참여 방법을 간단하게 작성해주세요. (잘못된 허위 정보, 게시글 정책의 위반되는 내의 게시글은 제한될 수 있어요.)"
                    minRows={6}
                    value={value}
                    error={!!error}
                    maxLength={300}
                    onFocus={() => clearErrors('eventContent')}
                  />
                </EventUField>
              )}
            />
          </EventWriteCard>
          <EventWriteCard
            title="경품 및 일정"
            cardIndex={3}
            isExpanded={currentStep === 3}
            onClickHeader={handleClickCardHeader}>
            <Controller
              name="keywordList"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <EventUField title="이벤트 경품" light descLeft={error?.message} error={!!error}>
                  <KeywordControl
                    {...field}
                    error={!!error}
                    onClick={() => clearErrors('keywordList')}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventDtRange"
              control={control}
              render={({ field: { value, onChange, ref }, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 기간"
                  light
                  descLeft={
                    error &&
                    (error.message ||
                      (error as any).eventStartDt?.message ||
                      (error as any).eventEndDt?.message)
                  }
                  error={!!error}>
                  <Box display="flex" gap="12px">
                    {msgService.isWebView && (
                      <>
                        <EventUDatePicker
                          placeholder={value.eventStartDt}
                          selected={!!value.eventStartDt}
                          value={value.eventStartDt}
                          onClick={async () => {
                            clearErrors('eventDtRange');

                            const result = await openDatePicker({
                              selectedDate: value.eventStartDt,
                              enabledToDate: watchValues.eventDtRange?.eventEndDt,
                            });
                            !!result
                              ? onChange({ ...value, eventStartDt: result })
                              : onChange(value);
                          }}
                          error={!!error}
                          ref={ref}
                        />
                        <EventUDatePicker
                          placeholder={value.eventEndDt}
                          selected={!!value.eventEndDt}
                          value={value.eventEndDt}
                          onClick={async () => {
                            clearErrors('eventDtRange');

                            const result = await openDatePicker({
                              selectedDate: value.eventEndDt,
                              enabledFromDate: watchValues.eventDtRange?.eventStartDt
                                ? dayjs
                                    .max(
                                      dayjs(watchValues.eventDtRange.eventStartDt),
                                      dateTimeUtils.today(),
                                    )!
                                    .format()
                                : dateTimeUtils.toDayYYYYMMDD(),
                            });
                            !!result ? onChange({ ...value, eventEndDt: result }) : onChange(value);
                          }}
                          error={!!error}
                          ref={ref}
                        />
                      </>
                    )}
                    {!msgService.isWebView && (
                      <>
                        <EventUHtmlDatePicker
                          value={value?.eventStartDt}
                          onClick={() => clearErrors('eventDtRange')}
                          onChange={({ target: { value: pickedValue } }) =>
                            onChange({ ...value, eventStartDt: pickedValue })
                          }
                          error={!!error}
                          ref={ref}
                        />
                        <EventUHtmlDatePicker
                          value={value?.eventEndDt}
                          onClick={() => clearErrors('eventDtRange')}
                          onChange={({ target: { value: pickedValue } }) =>
                            onChange({ ...value, eventEndDt: pickedValue })
                          }
                          error={!!error}
                          ref={ref}
                        />
                      </>
                    )}
                  </Box>
                </EventUField>
              )}
            />
            <Controller
              name="eventAnnouncementTypeId"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <EventUField
                  title="당첨자 발표"
                  light
                  checked={!!field.value}
                  descLeft={error?.message}
                  error={!!error}>
                  <Box display="flex" gap="12px">
                    {announcementTypes
                      .filter(e => e.displayYn === 'Y')
                      .map(type => (
                        <AnnouncementTypeButton
                          {...field}
                          key={type.value}
                          selected={type.value === field.value}
                          onClick={() => {
                            clearErrors('eventAnnouncementTypeId');

                            if (type.value === field.value) {
                              setValue('eventAnnouncementDt', defaultValues.eventAnnouncementDt);
                              field.onChange(0);
                            } else {
                              field.onChange(type.value);
                            }
                          }}>
                          {type.label}
                        </AnnouncementTypeButton>
                      ))}
                  </Box>
                </EventUField>
              )}
            />
            {!!watchValues.eventAnnouncementTypeId && (
              <Controller
                name="eventAnnouncementDt"
                control={control}
                render={({ field: { value, onChange, ...field }, fieldState: { error } }) => (
                  <EventUField light descLeft={error?.message} error={!!error}>
                    {msgService.isWebView ? (
                      <EventUDatePicker
                        {...field}
                        placeholder={value}
                        selected={!!value}
                        onClick={async () => {
                          clearErrors('eventAnnouncementDt');

                          const result = await openDatePicker({
                            selectedDate: value,
                            enabledFromDate: dateTimeUtils.toDayYYYYMMDD(),
                          });
                          !!result ? onChange(result) : onChange(value);
                        }}
                      />
                    ) : (
                      <EventUHtmlDatePicker
                        {...field}
                        value={value}
                        onChange={onChange}
                        onClick={() => clearErrors('eventAnnouncementDt')}
                        error={!!error}
                      />
                    )}
                  </EventUField>
                )}
              />
            )}
            <Controller
              name="isGuidelineChecked"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <EventUField light descLeft={error?.message} error={!!error}>
                  <EventUCheckbox
                    {...field}
                    onClick={() => clearErrors('isGuidelineChecked')}
                    label={
                      <S.Guideline>
                        <S.GuidelineBlue
                          onClick={async ev => {
                            ev.preventDefault();
                            window.open(`/mypage/setting/terms/${TERMS_CD.TERM_OF_EVENT_WRITE}`);
                          }}>
                          이벤트 작성 가이드 라인
                        </S.GuidelineBlue>
                        을 준수했어요.
                      </S.Guideline>
                    }
                    checked={!!field.value}
                  />
                </EventUField>
              )}
            />
          </EventWriteCard>
        </S.FormContentContainer>
        <S.Lifter />
        <S.FooterContainer>
          <EventUBtn
            type="submit"
            disabled={currentStep === 0 || registerEvent.isPending || modifyEvent.isPending}
            buttontype="primaryFilled"
            fullWidth>
            {currentStep < 3 ? '다음' : '완료'}
          </EventUBtn>
        </S.FooterContainer>
      </form>
    </S.PageContainer>
  );
};

export default EventWriteDetailPage;
