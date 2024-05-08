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
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Event } from 'types/event';
import * as Container from './component/Container';
import { detailFormDefaultValues } from 'constants/eventWrite';
import { EventWriteService } from 'services/eventWriteService';
import {
  applyUrlApiSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
  detailFormStep3Schema,
} from './validator';
import { eventApplyTypeStore, snackbarStore } from 'stores';
import ChipRadio from './component/ChipRadio';
import eventApplyPlatformStore from 'stores/eventApplyPlatform';
import FatRadio from './component/FatRadio';
import eventAnnouncementTypeStore from 'stores/eventAnnouncementType.store';
import KeywordControl from './component/KeywordControl';
import EventUHtmlSelect from 'components/forms/EventUHtmlSelect';
import EventUHtmlDatePicker from 'components/forms/EventUHtmlDatePicker';
import EventUHtmlPhotoFrame from 'components/forms/EventUHtmlPhotoFrame';
import { ValidationError } from 'yup';
import useEventQuery from 'queries/useEventQuery';
import { useNavigate } from 'react-router-dom';

/**
 * 이벤트 내용 작성 페이지
 */
interface DetailFormProps {
  initValues: Event.Write.DetailFormValues;
  eventId: number;
}
const EventWriteDetail = ({ initValues, eventId }: DetailFormProps) => {
  const writeService = new EventWriteService();
  const navigate = useNavigate();
  const { openToSnackbar } = snackbarStore();

  const { eventApplyTypes } = eventApplyTypeStore();
  const { eventApplyPlatforms } = eventApplyPlatformStore();
  const { eventAnnouncementTypes } = eventAnnouncementTypeStore();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const registerEvent = useEventQuery.useRegisterEventQuery();

  const { handleSubmit, control, setError, watch } = useForm<Event.Write.DetailFormValues>({
    resolver: yupResolver(writeService.getSchemaByCurrentStep(currentStep)),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
    defaultValues: initValues ? initValues : detailFormDefaultValues,
  });
  const eventAnnouncementTypeId = watch('eventAnnouncementTypeId');

  const onFormValid: SubmitHandler<Event.Write.DetailFormValues> = async submitValues => {
    // step이 3 미만이면 다음 카드 보여줌
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      return;
    }
    // applyUrl validation
    try {
      await applyUrlApiSchema.validate(submitValues.eventApplyUrl);
    } catch (ex) {
      if (ex instanceof ValidationError) {
        setCurrentStep(1);
        setError('eventApplyUrl', { message: ex.message });
        return;
      }
    }
    const response = await registerEvent.mutateAsync(submitValues);
    if (response.code !== '000000') {
      openToSnackbar(<div>{response.messages.at(-1)}</div>);
      return;
    }

    navigate('/event/' + response.result?.eventId);
  };
  const onFormInvalid = (invalidFields: unknown) => {
    const firstField = Object.keys(invalidFields as Event.Write.DetailFormValues)[0];

    if (Object.keys(detailFormStep1Schema.fields).includes(firstField)) setCurrentStep(1);
    else if (Object.keys(detailFormStep2Schema.fields).includes(firstField)) setCurrentStep(2);
    else if (Object.keys(detailFormStep3Schema.fields).includes(firstField)) setCurrentStep(3);
  };

  const handleClickHeader = (clickedIndex: number) => {
    setCurrentStep(clickedIndex === currentStep ? 0 : clickedIndex);
  };

  return (
    <Container.FormPageContainer>
      <form onSubmit={handleSubmit(onFormValid, onFormInvalid)}>
        <Container.FormContentContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <EventWriteCard
              title="기본 정보 입력"
              cardIndex={1}
              isExpanded={currentStep === 1}
              onClickHeader={handleClickHeader}>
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
                      disabled={eventId === 0}
                      value={value}
                      onChange={onChange}
                      onBlur={() => {
                        applyUrlApiSchema
                          .validate(value)
                          .then(() => onBlur())
                          .catch(({ message }) => setError('eventApplyUrl', { message }));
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
                      onChange={onChange}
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
                    <EventUHtmlPhotoFrame
                      value={value}
                      onChange={onChange}
                      onBlur={onBlur}
                      error={!!error}
                    />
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
                        type="button"
                        placeholder={eventApplyTypes.find(e => e.value === value)?.label || '선택'}
                        selected={!!value}
                        value={value}
                        onChange={onChange}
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
              onClickHeader={handleClickHeader}>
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
                    />
                  </EventUField>
                )}
              />
              <Controller
                name="eventHint"
                control={control}
                render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                  <EventUField
                    title="이벤트 설명"
                    required
                    descLeft={error?.message}
                    error={!!error}>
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
                    descRight={`${value?.length || 0}/${300}`}>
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
              onClickHeader={handleClickHeader}>
              <Controller
                name="keywordList"
                control={control}
                render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                  <EventUField
                    title="이벤트 경품"
                    required
                    descLeft={error?.message}
                    error={!!error}>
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
                            placeholder={value?.eventStartDt || '2024-04-01'}
                            selected={!!value?.eventStartDt}
                            value={value.eventStartDt}
                            onChange={onChange}
                            onBlur={onBlur}
                            error={!!error}
                          />
                          <EventUDatePicker
                            placeholder={value?.eventEndDt || '2024-04-01'}
                            selected={!!value?.eventEndDt}
                            value={value.eventStartDt}
                            onChange={onChange}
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
              {eventAnnouncementTypeId && (
                <Controller
                  name="eventAnnouncementDt"
                  control={control}
                  render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
                    <EventUField descLeft={error?.message} error={!!error}>
                      {window.ReactNativeWebView ? (
                        <EventUDatePicker
                          placeholder={value || '2024.01.01'}
                          selected={!!value}
                          onChange={onChange}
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
                      label="이벤트 작성 가이드라인을 준수했어요"
                      value={value}
                      onChange={onChange}
                      onBlur={onBlur}
                    />
                  </EventUField>
                )}
              />
            </EventWriteCard>
          </div>
        </Container.FormContentContainer>
        <Container.FooterContainer>
          <EventUBtn type="submit" disabled={!currentStep} buttontype="primaryFilled" fullWidth>
            {currentStep < 3 ? '다음' : '완료'}
          </EventUBtn>
        </Container.FooterContainer>
      </form>
    </Container.FormPageContainer>
  );
};

export default EventWriteDetail;
