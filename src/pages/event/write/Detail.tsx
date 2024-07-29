import { useEffect, useState } from 'react';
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
import { Event } from 'types/event';
import * as S from './Detail.style';
import {
  applyUrlApiSchema,
  detailFormSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
  detailFormStep3Schema,
} from './schema';
import { eventStore, snackbarStore } from 'stores';
import ChipRadio from '../../../components/radioGroup/ChipRadio';
import FatRadio from './component/form-control/FatRadio';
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
import { AxiosError } from 'axios';
import KeywordControl from 'components/keywordControl/KeywordControl';
import { useRoute } from 'hooks';
import { useLocation, useParams } from 'react-router-dom';
import { detailFormDefaultValues, UPLOAD } from 'constants/eventWrite';
import { Box } from '@mui/material';
import useRouteInterceptor from 'hooks/useRouteInterceptor';
import { useTempSave } from 'hooks/useTempSave.hook';
import dayjs from 'dayjs';

const EventWriteDetailPage = () => {
  const location = useLocation();
  const initValues: Event.Write.DetailFormValues = location.state?.detailFormValues;
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;
  const navigate = useRoute();
  const isNew = eventId === 0;

  const postMessageService = new PostMessageService();

  const { openCropBase64 } = useImgCrop(postMessageService);
  const {
    openSelectEventApplyTypeId,
    openDatePicker,
    openConfirmOnBackPress,
    openConfirmRegister,
    openAlertRegisterComplete,
    openConfirmModify,
    openAlertModifyComplete,
    openConfirmEventWritePolicy,
    openAlertError,
  } = useDetailFormModal(postMessageService);
  const { openToSnackbar } = snackbarStore();
  const { announcementTypes, applyTypes, applyPlatforms } = eventStore();
  const tempSave = useTempSave(postMessageService);

  const [currentStep, setCurrentStep] = useState<number>(1);
  const getSchemaByCurrentStep = (step: number) => {
    if (step === 1) return detailFormStep1Schema as ObjectSchema<Event.Write.DetailFormValues>;
    if (step === 2) return detailFormStep2Schema as ObjectSchema<Event.Write.DetailFormValues>;
    return detailFormSchema;
  };

  const registerEvent = useEventQuery.useRegisterEventQuery();
  const modifyEvent = useEventQuery.useModifyEventQuery();
  const uploadImages = useEventQuery.useUploadEventImagesQuery();

  const { handleSubmit, control, setError, setValue, getValues } =
    useForm<Event.Write.DetailFormValues>({
      resolver: yupResolver(getSchemaByCurrentStep(currentStep)),
      mode: 'onChange',
      reValidateMode: 'onChange',
      defaultValues: { ...detailFormDefaultValues, ...initValues },
    });
  const watchValues = useWatch<Event.Write.DetailFormValues>({ control });

  const onFormValid: SubmitHandler<Event.Write.DetailFormValues> = async submitValues => {
    // eventApplyUrl 중복 검사
    if (initValues.eventApplyUrl !== submitValues.eventApplyUrl) {
      const isValidApplyUrl = await doApiValidateApplyUrl(submitValues.eventApplyUrl);
      if (!isValidApplyUrl) return;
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
            await openAlertRegisterComplete();
            navigate({
              pathname: 'eventDetail',
              option: {
                pathParams: { eventId: result.eventId },
                overrides: { eventType: 'replace' },
              },
            });
          })
          .catch(ex => {
            if (!(ex instanceof AxiosError)) throw ex;
            if (!ex.response?.data) throw ex;
            const response = ex.response.data;
            openAlertError(response.messages);
          });
    }
    // 수정
    else {
      const isConfirm = await openConfirmModify();
      isConfirm &&
        modifyEvent
          .mutateAsync({ eventId, formValues: submitValues })
          .then(async () => {
            await openAlertModifyComplete();
            navigate({ pathname: 'back' });
          })
          .catch(async ex => {
            if (!(ex instanceof AxiosError)) throw ex;
            if (!ex.response?.data) throw ex;

            const response = ex.response.data;
            /**
             * 200104: 수정 가능한 시간 초과
             * 시간이 초과되어 수정하지 못하더라도, 수정에 성공한 것처럼 해달라는 요구사항이 있음.
             * https://www.notion.so/datau/04-20-fa66dbac15c64f9e95dcf51e4de5c845?pvs=4#bcde4bd1b6934c8e9e362ab882707ea3
             */
            if (response.code === '200104') {
              await openAlertModifyComplete();
              navigate({ pathname: 'back' });
              return;
            }

            openAlertError(response.messages);
          });
    }
  };

  const onFormInvalid = (invalidFields: unknown) => {
    openToSnackbar('필수 항목을 확인해주세요');
    const firstField = Object.keys(invalidFields as object)[0];

    if (Object.keys(detailFormStep1Schema.fields).includes(firstField)) setCurrentStep(1);
    else if (Object.keys(detailFormStep2Schema.fields).includes(firstField)) setCurrentStep(2);
    else if (Object.keys(detailFormStep3Schema.fields).includes(firstField)) setCurrentStep(3);
  };

  const handleClickCardHeader = (clickedIndex: number) => {
    setCurrentStep(clickedIndex === currentStep ? 0 : clickedIndex);
  };

  const doApiValidateApplyUrl = async (applyUrl: string) => {
    try {
      await applyUrlApiSchema.validate(applyUrl);
      return true;
    } catch (ex) {
      if (ex instanceof ValidationError) {
        setCurrentStep(1);
        setError('eventApplyUrl', { message: ex.message });
        return false;
      } else {
        throw ex;
      }
    }
  };

  // 썸네일 이미지 삭제 시
  useEffect(() => {
    if (!watchValues.eventImageFile) {
      setValue('eventImageFileId', 0);
      setValue('eventThumbnailImageFileId', 0);
    }
  }, [watchValues.eventImageFile, setValue]);

  // 임시 저장
  const [isFormChanged, setIsFormChanged] = useState<boolean>(false);
  const onFormChange = () => setIsFormChanged(true);

  useEffect(() => {
    const handler = async () => {
      const formValues = getValues();
      const result = await tempSave.set(formValues);

      !!result && setIsFormChanged(false);
      !!result
        ? openToSnackbar('임시 저장이 완료되었어요')
        : openToSnackbar('잠시 후 다시 시도해주세요');
    };

    window.addEventListener('temp-save', handler);
    return () => {
      window.removeEventListener('temp-save', handler);
    };
  }, [openToSnackbar, getValues, tempSave]);

  // 페이지 이동 요청 시
  const interceptor = useRouteInterceptor();
  useEffect(() => {
    (async () => {
      const callback = async (routeData: Route.Data) => {
        if (!isNew) return routeData;
        if (routeData.eventType !== 'pop') return routeData;
        if (!isFormChanged) return routeData;
        const isConfirm = await openConfirmOnBackPress();
        return isConfirm ? routeData : undefined;
      };
      interceptor.setCallback(callback);
    })();

    return () => {
      interceptor.clearCallback();
    };
  }, [getValues, isFormChanged, isNew]);

  return (
    <S.PageContainer>
      <form onSubmit={handleSubmit(onFormValid, onFormInvalid)} onChange={onFormChange}>
        <S.FormContentContainer>
          <EventWriteCard
            title="기본 정보 입력"
            cardIndex={1}
            isExpanded={currentStep === 1}
            onClickHeader={handleClickCardHeader}>
            <Controller
              name="eventApplyUrl"
              control={control}
              render={({ field: { onBlur, ...field }, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 중복 확인"
                  light
                  descLeft={error?.message}
                  error={!!error}>
                  <EventUTextarea
                    {...field}
                    disabled={isNew}
                    onBlur={() => {
                      onBlur();
                      initValues.eventApplyUrl !== field.value &&
                        doApiValidateApplyUrl(field.value);
                    }}
                    error={!!error}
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
                          selected={String(e.value) === String(value)}
                          error={!!error}
                          ref={i === 0 ? ref : undefined}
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
                    placeholder="이벤트를 진행하는 기업/업체명"
                    error={!!error}
                    onChange={ev => onChange(parserUtils.trimSpaces(ev.target.value))}
                    maxLength={15}
                    {...field}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventImageFile"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <EventUField light descLeft={error?.message} error={!!error}>
                  {postMessageService.isWebView && (
                    <EventUPhotoPicker
                      {...field}
                      isLoading={uploadImages.isPending}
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
                      error={!!error}
                    />
                  )}
                  {!postMessageService.isWebView && (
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
              render={({ field: { value, onChange, ...field }, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 응모 방법"
                  light
                  descLeft={error?.message}
                  error={!!error}>
                  {postMessageService.isWebView && (
                    <EventUSelect
                      placeholder={applyTypes.find(e => e.value === value)?.label}
                      selected={!!value}
                      value={value}
                      onClick={async () => {
                        const result = await openSelectEventApplyTypeId(applyTypes, value);
                        !!result ? onChange(result) : onChange(value);
                      }}
                      error={!!error}
                      {...field}
                    />
                  )}
                  {!postMessageService.isWebView && (
                    <EventUHtmlSelect
                      options={applyTypes.map(t => ({
                        label: t.label,
                        value: String(t.value),
                      }))}
                      value={value}
                      onChange={onChange}
                      error={!!error}
                      {...field}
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
                    placeholder="이벤트 제목을 작성해주세요"
                    error={!!error}
                    maxLength={30}
                    {...field}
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
                    placeholder="정답 또는 힌트를 작성해주세요"
                    error={!!error}
                    maxLength={30}
                    {...field}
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
                    placeholder="이벤트 설명과 참여 방법을 간단하게 작성해주세요. (잘못된 허위 정보, 게시글 정책의 위반되는 내의 게시글은 제한될 수 있어요.)"
                    minRows={6}
                    value={value}
                    error={!!error}
                    maxLength={300}
                    {...field}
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
                  <KeywordControl {...field} error={!!error} />
                </EventUField>
              )}
            />
            <Controller
              name="eventDtRange"
              control={control}
              render={({ field: { value, onChange, onBlur, ref }, fieldState: { error } }) => (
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
                    {postMessageService.isWebView && (
                      <>
                        <EventUDatePicker
                          placeholder={
                            value.eventStartDt
                              ? dateTimeUtils.YYYYMMDD(value.eventStartDt)
                              : undefined
                          }
                          selected={!!value.eventStartDt}
                          value={value.eventStartDt}
                          onClick={async () => {
                            const result = await openDatePicker({
                              selectedDate: value.eventStartDt,
                              enabledToDate: watchValues.eventDtRange?.eventEndDt,
                            });
                            !!result
                              ? onChange({ ...value, eventStartDt: result })
                              : onChange(value);
                          }}
                          onBlur={onBlur}
                          error={!!error}
                          ref={ref}
                        />
                        <EventUDatePicker
                          placeholder={
                            value.eventEndDt ? dateTimeUtils.YYYYMMDD(value.eventEndDt) : undefined
                          }
                          selected={!!value.eventEndDt}
                          value={value.eventEndDt}
                          onClick={async () => {
                            const result = await openDatePicker({
                              selectedDate: value.eventEndDt,
                              enabledFromDate: watchValues.eventDtRange?.eventStartDt
                                ? dayjs
                                    .max(
                                      dayjs(watchValues.eventDtRange.eventStartDt),
                                      dateTimeUtils.today(),
                                    )!
                                    .format('YYYY.MM.DD')
                                : dateTimeUtils.toDayYYYYMMDD(),
                            });
                            !!result ? onChange({ ...value, eventEndDt: result }) : onChange(value);
                          }}
                          onBlur={onBlur}
                          error={!!error}
                          ref={ref}
                        />
                      </>
                    )}
                    {!postMessageService.isWebView && (
                      <>
                        <EventUHtmlDatePicker
                          value={value?.eventStartDt}
                          onChange={({ target: { value: pickedValue } }) =>
                            onChange({ ...value, eventStartDt: pickedValue })
                          }
                          onBlur={onBlur}
                          error={!!error}
                          ref={ref}
                        />
                        <EventUHtmlDatePicker
                          value={value?.eventEndDt}
                          onChange={({ target: { value: pickedValue } }) =>
                            onChange({ ...value, eventEndDt: pickedValue })
                          }
                          onBlur={onBlur}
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
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField
                  title="당첨자 발표"
                  light
                  checked={!!value}
                  descLeft={error?.message}
                  error={!!error}>
                  <Box display="flex" gap="12px">
                    {announcementTypes
                      .filter(e => e.displayYn === 'Y')
                      .map(e => (
                        <FatRadio
                          name="eventAnnouncementTypeId"
                          key={e.value}
                          label={e.label}
                          value={e.value}
                          onChange={onChange}
                          onBlur={onBlur}
                          checked={e.value === value}
                        />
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
                    {postMessageService.isWebView ? (
                      <EventUDatePicker
                        {...field}
                        placeholder={value}
                        selected={!!value}
                        onClick={async () => {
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
                    label={
                      <S.Guideline>
                        <S.GuidelineBlue
                          onClick={async ev => {
                            ev.preventDefault();
                            const isAgree = await openConfirmEventWritePolicy();
                            field.onChange(isAgree);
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
