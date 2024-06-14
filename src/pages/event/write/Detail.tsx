import { useEffect, useState } from 'react';
import {
  EventUBtn,
  EventUCheckbox,
  EventUDatePicker,
  EventUField,
  EventUInput,
  EventUSelect,
  EventUTextarea,
  EventUTypography,
} from 'components';
import EventWriteCard from 'components/cards/EventWriteCard';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Event } from 'types/event';
import * as Container from './component/Container';
import {
  applyUrlApiSchema,
  detailFormSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
  detailFormStep3Schema,
} from './formValidator';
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
import { dateTimeUtils } from 'utils';
import useDetailFormModal from './component/modal/useDetailFormModal.hook';
import useImgCrop from 'hooks/useImgCrop.hook';
import { AxiosError } from 'axios';
import KeywordControl from 'components/keywordControl';
import { useRoute } from 'hooks';
import { useLocation, useParams } from 'react-router-dom';
import { detailFormDefaultValues } from 'constants/eventWrite';

const EventWriteDetailPage = () => {
  const location = useLocation();
  const initValues: Event.Write.DetailFormValues = location.state?.detailFormValues;
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;

  const postMessageService = new PostMessageService();

  const { openCropBase64 } = useImgCrop(postMessageService);
  const {
    openSelectEventApplyTypeId,
    openPickerEventStartDt,
    openPickerEventEndDt,
    openPickerAnnouncementDt,
    openConfirmRegister,
    openAlertRegisterComplete,
    openConfirmModify,
    openAlertModifyComplete,
    openConfirmEventWritePolicy,
    openAlertError,
  } = useDetailFormModal(postMessageService);
  const { openToSnackbar } = snackbarStore();
  const navigate = useRoute();

  const isNew = eventId === 0;

  const { announcementTypes, applyTypes, applyPlatforms, setWriteFormValues, fetchCodes } =
    eventStore();
  useEffect(() => {
    if ((announcementTypes.length === 0 || applyTypes.length === 0, applyPlatforms.length === 0)) {
      fetchCodes();
    }
  }, []);

  const [currentStep, setCurrentStep] = useState<number>(1);
  const getSchemaByCurrentStep = (step: number) => {
    if (step === 1) return detailFormStep1Schema as ObjectSchema<Event.Write.DetailFormValues>;
    if (step === 2) return detailFormStep2Schema as ObjectSchema<Event.Write.DetailFormValues>;
    return detailFormSchema;
  };

  const registerEvent = useEventQuery.useRegisterEventQuery();
  const modifyEvent = useEventQuery.useModifyEventQuery();

  const { handleSubmit, control, watch, setError } = useForm<Event.Write.DetailFormValues>({
    resolver: yupResolver(getSchemaByCurrentStep(currentStep)),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: { ...detailFormDefaultValues, ...initValues },
  });

  const formValues = watch();

  const onFormValid: SubmitHandler<Event.Write.DetailFormValues> = async submitValues => {
    // eventApplyUrl 중복 검사
    if (initValues.eventApplyUrl !== submitValues.eventApplyUrl) {
      const isValidApplyUrl = await doApiValidateApplyUrl(submitValues.eventApplyUrl);
      if (!isValidApplyUrl) return;
    }

    // 최종 제출이 아니면 다음 스탭으로 이동
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      return;
    }
    // 등록
    if (isNew) {
      const isConfirm = await openConfirmRegister();
      isConfirm &&
        registerEvent
          .mutateAsync({ formValues: submitValues })
          .then(async result => {
            await openAlertRegisterComplete();
            goEventDetailPage(result!.eventId);
          })
          .catch(ex => {
            if (!(ex instanceof AxiosError)) throw ex;
            if (!ex.response?.data) throw ex;
            openAlertError(ex.response.data.messages.at(-1));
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
            goEventDetailPage(eventId);
          })
          .catch(ex => {
            if (!(ex instanceof AxiosError)) throw ex;
            if (!ex.response?.data) throw ex;
            openAlertError(ex.response.data.messages.at(-1));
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

  useEffect(() => {
    setWriteFormValues(formValues);
  }, [formValues]);

  const goEventDetailPage = (eventId: number) => {
    navigate({ pathname: 'eventDetail', option: { pathParams: { eventId } } });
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

  return (
    <Container.FormPageContainer>
      <form onSubmit={handleSubmit(onFormValid, onFormInvalid)}>
        <Container.FormContentContainer>
          <EventWriteCard
            title="기본 정보 입력"
            cardIndex={1}
            isExpanded={currentStep === 1}
            onClickHeader={handleClickCardHeader}>
            <Controller
              name="eventApplyUrl"
              control={control}
              render={({ field: { value, onBlur, ...field }, fieldState: { error } }) => (
                <EventUField title="이벤트 중복 확인" descLeft={error?.message} error={!!error}>
                  <EventUTextarea
                    disabled={isNew}
                    value={value}
                    onBlur={() => {
                      onBlur();
                      if (initValues.eventApplyUrl !== value) {
                        doApiValidateApplyUrl(value);
                      }
                    }}
                    error={!!error}
                    {...field}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventApplyPlatformId"
              control={control}
              render={({ field: { value, ref, ...field }, fieldState: { error } }) => (
                <EventUField descLeft={error?.message} error={!!error}>
                  <Container.ApplyPlatformInputContainer>
                    {applyPlatforms
                      .filter(e => e.displayYn === 'Y')
                      .map((e, i) => (
                        <ChipRadio
                          key={e.value}
                          label={e.label}
                          value={e.value}
                          selected={String(e.value) === String(value)}
                          error={!!error}
                          ref={i === 0 ? ref : undefined}
                          {...field}
                        />
                      ))}
                  </Container.ApplyPlatformInputContainer>
                </EventUField>
              )}
            />
            <Controller
              name="eventHost"
              control={control}
              render={({ field: { onChange, ...field }, fieldState: { error } }) => (
                <EventUField title="이벤트 주최사" descLeft={error?.message} error={!!error}>
                  <EventUInput
                    placeholder="이벤트를 진행하는 기업/업체명"
                    error={!!error}
                    onChange={e => onChange(e.target.value.replaceAll(' ', ''))}
                    maxLength={15}
                    {...field}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventImageFile"
              control={control}
              render={({ field: { value, onChange, ...field }, fieldState: { error } }) => (
                <EventUField descLeft={error?.message} error={!!error}>
                  {postMessageService.isWebView && (
                    <EventUPhotoPicker
                      value={value}
                      onClick={async () => {
                        const result = await openCropBase64({ width: 360, height: 400 });
                        !!result ? onChange(result) : onChange(value);
                      }}
                      onChange={onChange}
                      error={!!error}
                      {...field}
                    />
                  )}
                  {!postMessageService.isWebView && (
                    <EventUHtmlPhotoPicker
                      value={value}
                      onChange={onChange}
                      error={!!error}
                      {...field}
                    />
                  )}
                </EventUField>
              )}
            />
            <Controller
              name="eventApplyTypeId"
              control={control}
              render={({ field: { value, onChange, ...field }, fieldState: { error } }) => (
                <EventUField title="이벤트 응모 방법" descLeft={error?.message} error={!!error}>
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
                        value: t.value + '',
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
                <EventUField title="이벤트명" descLeft={error?.message} error={!!error}>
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
                <EventUField title="이벤트 설명" descLeft={error?.message} error={!!error}>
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
                <EventUField title="이벤트 경품" descLeft={error?.message} error={!!error}>
                  <KeywordControl {...field} />
                </EventUField>
              )}
            />
            <Controller
              name="eventDtRange"
              control={control}
              render={({ field: { value, onChange, onBlur, ref }, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 기간"
                  descLeft={
                    error &&
                    (error.message ||
                      (error as any).eventStartDt?.message ||
                      (error as any).eventEndDt?.message)
                  }
                  error={!!error}>
                  <div style={{ display: 'flex', gap: 12 }}>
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
                            const result = await openPickerEventStartDt(value.eventStartDt);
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
                            const result = await openPickerEventEndDt(value.eventEndDt);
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
                  </div>
                </EventUField>
              )}
            />
            <Controller
              name="eventAnnouncementTypeId"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField
                  title="당첨자 발표"
                  checked={!!value}
                  descLeft={error?.message}
                  error={!!error}>
                  <div style={{ display: 'flex', gap: 12 }}>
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
                  </div>
                </EventUField>
              )}
            />
            {!!formValues.eventAnnouncementTypeId && (
              <Controller
                name="eventAnnouncementDt"
                control={control}
                render={({ field: { value, onChange, ...field }, fieldState: { error } }) => (
                  <EventUField descLeft={error?.message} error={!!error}>
                    {postMessageService.isWebView ? (
                      <EventUDatePicker
                        placeholder={value}
                        selected={!!value}
                        onClick={async () => {
                          const result = await openPickerAnnouncementDt(value);
                          !!result ? onChange(result) : onChange(value);
                        }}
                        {...field}
                      />
                    ) : (
                      <EventUHtmlDatePicker
                        value={value}
                        onChange={onChange}
                        error={!!error}
                        {...field}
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
                <EventUField descLeft={error?.message} error={!!error}>
                  <EventUCheckbox
                    label={
                      <>
                        <EventUTypography typographyKey="body2" colorKey="blue50">
                          <span
                            style={{ textDecoration: 'underline' }}
                            onClick={async e => {
                              e.preventDefault();
                              const isAgree = await openConfirmEventWritePolicy();
                              field.onChange(isAgree);
                            }}>
                            이벤트 작성 가이드 라인
                          </span>
                        </EventUTypography>
                        <EventUTypography typographyKey="body2" colorKey="black90">
                          을 준수했어요.
                        </EventUTypography>
                      </>
                    }
                    checked={!!field.value}
                    {...field}
                  />
                </EventUField>
              )}
            />
          </EventWriteCard>
        </Container.FormContentContainer>
        <Container.FooterContainer>
          <EventUBtn
            type="submit"
            disabled={!currentStep || registerEvent.isPending}
            buttontype="primaryFilled"
            fullWidth>
            {currentStep < 3 ? '다음' : '완료'}
          </EventUBtn>
        </Container.FooterContainer>
      </form>
    </Container.FormPageContainer>
  );
};

export default EventWriteDetailPage;
