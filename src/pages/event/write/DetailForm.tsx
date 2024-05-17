import { useState } from 'react';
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
import { detailFormDefaultValues } from 'constants/eventWrite';
import { EventWriteService } from 'services/eventWriteService';
import {
  applyUrlApiSchema,
  detailFormSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
  detailFormStep3Schema,
} from './formValidator';
import { eventApplyTypeStore, snackbarStore } from 'stores';
import ChipRadio from './component/form-control/ChipRadio';
import eventApplyPlatformStore from 'stores/eventApplyPlatform';
import FatRadio from './component/form-control/FatRadio';
import eventAnnouncementTypeStore from 'stores/eventAnnouncementType.store';
import KeywordControl from './component/form-control/KeywordControl';
import EventUHtmlSelect from 'components/forms/EventUHtmlSelect';
import EventUHtmlDatePicker from 'components/forms/EventUHtmlDatePicker';
import EventUHtmlPhotoPicker from 'components/forms/EventUHtmlPhotoPicker';
import { ObjectSchema, ValidationError } from 'yup';
import useEventQuery from 'queries/useEventQuery';
import { useNavigate } from 'react-router-dom';
import EventUPhotoPicker from 'components/forms/EventUPhotoPicker';
import { useModal } from 'hooks';
import { PostMessageService } from 'services';
import { dateTimeUtils } from 'utils';
import useDetailFormModal from './component/modal/useDetailFormModal.hook';
import useImgCrop from 'hooks/useImgCrop.hook';
import { AxiosError } from 'axios';
import { Snackbar } from '@mui/material';
import useAppStorage from 'hooks/useAppStorage';

interface DetailFormProps {
  initValues: Event.Write.DetailFormValues;
  eventId: number;
}
const EventWriteDetail = ({ initValues, eventId }: DetailFormProps) => {
  const eventWriteService = new EventWriteService();
  const postMessageService = new PostMessageService();

  const { openSelect, openDatePicker } = useModal(postMessageService);
  const { openCropBase64 } = useImgCrop(postMessageService);
  const {
    openConfirmRegister,
    openAlertRegisterComplete,
    openConfirmModify,
    openAlertModifyComplete,
    openConfirmEventWritePolicy,
    openAlertError,
  } = useDetailFormModal(postMessageService);
  const { openToSnackbar, onClose, open: snackbar, message: snackbarMsg } = snackbarStore();
  const { setItem, getItem, removeItem } = useAppStorage(postMessageService);

  const isNew = eventId === 0;
  const navigate = useNavigate();
  const goEventDetailPage = (eventId: number) => navigate('/event/' + eventId);

  const { eventApplyTypes } = eventApplyTypeStore();
  const { eventApplyPlatforms } = eventApplyPlatformStore();
  const { eventAnnouncementTypes } = eventAnnouncementTypeStore();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const getSchemaByCurrentStep = (step: number) => {
    if (step === 1) return detailFormStep1Schema as ObjectSchema<Event.Write.DetailFormValues>;
    if (step === 2) return detailFormStep2Schema as ObjectSchema<Event.Write.DetailFormValues>;

    return detailFormSchema;
  };

  const registerEvent = useEventQuery.useRegisterEventQuery();
  const modifyEvent = useEventQuery.useModifyEventQuery();

  const { handleSubmit, control, setError, watch } = useForm<Event.Write.DetailFormValues>({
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
            removeItem('eventWriteFormValues');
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
          .mutateAsync({ eventId: eventId, formValues: submitValues })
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
    const firstField = Object.keys(invalidFields as Event.Write.DetailFormValues)[0];

    if (Object.keys(detailFormStep1Schema.fields).includes(firstField)) setCurrentStep(1);
    else if (Object.keys(detailFormStep2Schema.fields).includes(firstField)) setCurrentStep(2);
    else if (Object.keys(detailFormStep3Schema.fields).includes(firstField)) setCurrentStep(3);
  };

  const onClickCardHeader = (clickedIndex: number) => {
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

  return (
    <Container.FormPageContainer>
      <form onSubmit={handleSubmit(onFormValid, onFormInvalid)}>
        <Container.FormContentContainer>
          <EventWriteCard
            title="기본 정보 입력"
            cardIndex={1}
            isExpanded={currentStep === 1}
            onClickHeader={onClickCardHeader}>
            <Controller
              name="eventApplyUrl"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 중복 확인"
                  required
                  descLeft={error?.message}
                  error={!!error}>
                  <EventUTextarea
                    disabled={isNew}
                    value={value}
                    onChange={onChange}
                    onBlur={async () => {
                      onBlur();
                      if (initValues.eventApplyUrl !== value) {
                        doApiValidateApplyUrl(value);
                      }
                    }}
                    error={!!error}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventApplyPlatformId"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField descLeft={error?.message} error={!!error}>
                  <Container.ApplyPlatformInputContainer>
                    {eventApplyPlatforms
                      .filter(e => e.displayYn === 'Y')
                      .sort((a, b) => b.displayOrder - a.displayOrder)
                      .map(e => (
                        <ChipRadio
                          name="eventApplyPlatformId"
                          key={e.value}
                          label={e.label}
                          value={e.value}
                          onChange={onChange}
                          onBlur={onBlur}
                          checked={e.value === value}
                          error={!!error}
                        />
                      ))}
                  </Container.ApplyPlatformInputContainer>
                </EventUField>
              )}
            />
            <Controller
              name="eventHost"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 주최사"
                  required
                  descLeft={error?.message}
                  error={!!error}>
                  <EventUInput
                    placeholder="이벤트를 진행하는 기업/업체명"
                    error={!!error}
                    value={value}
                    onChange={e => onChange(e.target.value.replaceAll(' ', ''))}
                    onBlur={onBlur}
                    maxLength={15}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventImageFile"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField descLeft={error?.message} error={!!error}>
                  {!!window.ReactNativeWebView && (
                    <EventUPhotoPicker
                      value={value}
                      onClick={async () => {
                        const imageBase64 = await openCropBase64({ width: 360, height: 400 });
                        onChange(imageBase64);
                      }}
                      onChange={onChange}
                      onBlur={onBlur}
                      error={!!error}
                    />
                  )}
                  {!window.ReactNativeWebView && (
                    <EventUHtmlPhotoPicker
                      value={value}
                      onChange={onChange}
                      onBlur={onBlur}
                      error={!!error}
                    />
                  )}
                </EventUField>
              )}
            />
            <Controller
              name="eventApplyTypeId"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 응모 방법"
                  required
                  descLeft={error?.message}
                  error={!!error}>
                  {!!window.ReactNativeWebView && (
                    <EventUSelect
                      placeholder={eventApplyTypes.find(e => e.value === value)?.label || '선택'}
                      selected={!!value}
                      value={value}
                      onClick={async () => {
                        const selectedLabel = await openSelect({
                          selectOptions: eventApplyTypes.map(e => e.label),
                          selectedOption: eventApplyTypes.find(e => e.value === value)?.label,
                        });
                        const selectedValue = eventApplyTypes.find(
                          e => e.label === selectedLabel,
                        )?.value;
                        selectedValue ? onChange(selectedValue) : onChange(value);
                      }}
                      onBlur={onBlur}
                      error={!!error}
                    />
                  )}
                  {!window.ReactNativeWebView && (
                    <EventUHtmlSelect
                      options={eventApplyTypes.map(t => ({
                        label: t.label,
                        value: t.value + '',
                      }))}
                      onChange={onChange}
                      onBlur={onBlur}
                      value={value}
                      label="응모 방법"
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
            onClickHeader={onClickCardHeader}>
            <Controller
              name="eventNm"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField title="이벤트명" required descLeft={error?.message} error={!!error}>
                  <EventUInput
                    placeholder="이벤트 제목을 작성해주세요"
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    error={!!error}
                    maxLength={30}
                    style={{ imeMode: 'active' }}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventHint"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField title="이벤트 설명" required descLeft={error?.message} error={!!error}>
                  <EventUInput
                    placeholder="정답 또는 힌트를 작성해주세요"
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    error={!!error}
                    maxLength={30}
                  />
                </EventUField>
              )}
            />
            <Controller
              name="eventContent"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField
                  descLeft={error?.message}
                  error={!!error}
                  descRight={`${value ? value.length : 0}/${300}`}>
                  <EventUTextarea
                    placeholder="이벤트 설명과 참여 방법을 간단하게 작성해주세요. (잘못된 허위 정보, 게시글 정책의 위반되는 내의 게시글은 제한될 수 있어요.)"
                    minRows={6}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    error={!!error}
                    maxLength={300}
                  />
                </EventUField>
              )}
            />
          </EventWriteCard>
          <EventWriteCard
            title="경품 및 일정"
            cardIndex={3}
            isExpanded={currentStep === 3}
            onClickHeader={onClickCardHeader}>
            <Controller
              name="keywordList"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField title="이벤트 경품" required descLeft={error?.message} error={!!error}>
                  <KeywordControl value={value} onChange={onChange} onBlur={onBlur} />
                </EventUField>
              )}
            />
            <Controller
              name="eventDtRange"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField
                  title="이벤트 기간"
                  required
                  descLeft={
                    error &&
                    (error.message ||
                      (error as any).eventStartDt?.message ||
                      (error as any).eventEndDt?.message)
                  }
                  error={!!error}>
                  <div style={{ display: 'flex', gap: 12 }}>
                    {!!window.ReactNativeWebView && (
                      <>
                        <EventUDatePicker
                          placeholder={
                            value.eventStartDt ? dateTimeUtils.YYYYMMDD(value.eventStartDt) : '선택'
                          }
                          selected={!!value.eventStartDt}
                          value={value.eventStartDt}
                          onClick={async () => {
                            const dateString = await openDatePicker({
                              value: value.eventStartDt
                                ? dateTimeUtils.dashedYYYYMMDD(value.eventStartDt)
                                : undefined,
                              btns: [
                                { title: '취소', btnType: 'primaryOutline' },
                                { title: '확인', btnType: 'primaryFilled' },
                              ],
                            });

                            if (['pressCancel', 'pressBackground'].includes(dateString)) {
                              onChange(value);
                            } else {
                              onChange({
                                ...value,
                                eventStartDt: dateTimeUtils.YYYYMMDD(dateString),
                              });
                            }
                          }}
                          onBlur={onBlur}
                          error={!!error}
                        />
                        <EventUDatePicker
                          placeholder={
                            value.eventEndDt ? dateTimeUtils.YYYYMMDD(value.eventEndDt) : '선택'
                          }
                          selected={!!value.eventEndDt}
                          value={value.eventEndDt}
                          onClick={async () => {
                            const dateString = await openDatePicker({
                              value: value.eventEndDt
                                ? dateTimeUtils.dashedYYYYMMDD(value.eventEndDt)
                                : undefined,
                              btns: [
                                { title: '취소', btnType: 'primaryOutline' },
                                { title: '확인', btnType: 'primaryFilled' },
                              ],
                            });

                            if (['pressCancel', 'pressBackground'].includes(dateString)) {
                              onChange(value);
                            } else {
                              onChange({
                                ...value,
                                eventEndDt: dateTimeUtils.YYYYMMDD(dateString),
                              });
                            }
                          }}
                          onBlur={onBlur}
                          error={!!error}
                        />
                      </>
                    )}
                    {!window.ReactNativeWebView && (
                      <>
                        <EventUHtmlDatePicker
                          value={value?.eventStartDt}
                          onChange={({ target: { value: pickedValue } }) =>
                            onChange({ ...value, eventStartDt: pickedValue })
                          }
                          onBlur={onBlur}
                          error={!!error}
                        />
                        <EventUHtmlDatePicker
                          value={value?.eventEndDt}
                          onChange={({ target: { value: pickedValue } }) =>
                            onChange({ ...value, eventEndDt: pickedValue })
                          }
                          onBlur={onBlur}
                          error={!!error}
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
                  check
                  checked={!!value}
                  descLeft={error?.message}
                  error={!!error}>
                  <div style={{ display: 'flex', gap: 12 }}>
                    {eventAnnouncementTypes
                      .filter(e => e.displayYn === 'Y')
                      .sort((a, b) => b.displayOrder - a.displayOrder)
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
            {formValues.eventAnnouncementTypeId && (
              <Controller
                name="eventAnnouncementDt"
                control={control}
                render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                  <EventUField descLeft={error?.message} error={!!error}>
                    {window.ReactNativeWebView ? (
                      <EventUDatePicker
                        placeholder={value || '선택'}
                        selected={!!value}
                        onClick={async () => {
                          const dateString = await openDatePicker({
                            value: value ? dateTimeUtils.dashedYYYYMMDD(value) : undefined,
                            btns: [
                              { title: '취소', btnType: 'primaryOutline' },
                              { title: '확인', btnType: 'primaryFilled' },
                            ],
                          });

                          if (['pressCancel', 'pressBackground'].includes(dateString)) {
                            onChange(value);
                          } else {
                            onChange(dateTimeUtils.YYYYMMDD(dateString));
                          }
                        }}
                        onBlur={onBlur}
                      />
                    ) : (
                      <EventUHtmlDatePicker value={value} onChange={onChange} onBlur={onBlur} />
                    )}
                  </EventUField>
                )}
              />
            )}
            <Controller
              name="isGuidelineChecked"
              control={control}
              render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                <EventUField descLeft={error?.message} error={!!error}>
                  <EventUCheckbox
                    label={
                      <>
                        <span
                          onClick={async e => {
                            e.preventDefault();
                            const isAgree = await openConfirmEventWritePolicy();
                            onChange(isAgree);
                          }}>
                          <EventUTypography typographyKey="body2" colorKey="blue50">
                            <span style={{ textDecoration: 'underline' }}>
                              이벤트 작성 가이드 라인
                            </span>
                          </EventUTypography>
                        </span>
                        을 준수했어요.
                      </>
                    }
                    value={!!value}
                    checked={!!value}
                    onChange={onChange}
                    onBlur={onBlur}
                  />
                </EventUField>
              )}
            />
            {/* <EventUBtn
              onClick={async () => {
                await setItem(
                  'eventWriteFormValues',
                  JSON.stringify({ ...formValues, eventApplyUrl: '' }),
                );
              }}
              buttontype="primaryFilled">
              임시저장
            </EventUBtn>
            <EventUBtn
              onClick={async () => {
                const item = await getItem('eventWriteFormValues');
                alert(item);
              }}
              buttontype="primaryFilled">
              조회
            </EventUBtn>
            <EventUBtn
              onClick={async () => {
                await removeItem('eventWriteFormValues');
              }}
              buttontype="primaryFilled">
              삭제
            </EventUBtn> */}
          </EventWriteCard>
        </Container.FormContentContainer>
        <Snackbar open={snackbar} onClose={onClose} message={snackbarMsg} />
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

export default EventWriteDetail;
