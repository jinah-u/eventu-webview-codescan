import useEventQuery from 'queries/useEventQuery';
import useEventWrite from './useEventWrite';
import { SubmitHandler, useForm } from 'react-hook-form';
import { Event } from 'types';
import { yupResolver } from '@hookform/resolvers/yup';
import { banWordApiSchema, eventWriteStep4Schema } from '../schema';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ValidationError } from 'yup';
import { useObjectChangeObserver } from 'hooks/useObjectChangeObserver';
import usePrompt from 'hooks/usePrompt';

const useEventWriteStep4 = () => {
  const {
    msgService,
    navigate,
    tempSave,
    initValues,
    modal: { openConfirmRegister, openConfirmModify, openAlertError },
    eventId,
    isNew,
    setEventWriteData,
    removeEventWriteData,
    removeEventWriteViewState,
    isObjectsDifferent,
  } = useEventWrite();
  const { data: bonusPoint } = useEventQuery.useCheckBonusPointQuery();
  const registerEvent = useEventQuery.useRegisterEventQuery();
  const modifyEvent = useEventQuery.useModifyEventQuery();

  const { control, handleSubmit, watch, setError, clearErrors, trigger } =
    useForm<Event.WriteRenewal.EventWriteStep4>({
      resolver: yupResolver(eventWriteStep4Schema),
      mode: 'onSubmit',
      reValidateMode: 'onSubmit',
      defaultValues: initValues,
      shouldFocusError: false,
    });

  const curFormValues = watch();
  const { eventContent } = curFormValues;
  const isButtonEnabled = eventContent?.length >= 10;

  const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false);
  const hintInputRef = useRef<HTMLInputElement>();
  const eventContentRef = useRef<HTMLTextAreaElement>();

  const onFormValid: SubmitHandler<Event.WriteRenewal.EventWriteStep4> = async submitValues => {
    let fieldName: keyof Event.WriteRenewal.EventWriteStep4 | null;

    // 서버 유효성 검증
    try {
      await banWordApiSchema.validate(submitValues['eventContent']);
    } catch (error) {
      if (!(error instanceof ValidationError)) {
        throw error;
      }

      fieldName = 'eventContent';

      if (error.type === 'network-error') {
        console.error('Network error during validation:', error);
        return;
      } else {
        setError(fieldName, { type: error.type, message: error.message });
      }
      return onFormInvalid({ [fieldName]: fieldName });
    }

    const state = initValues;

    const eventData: Event.WriteRenewal.EventWriteFormValues = {
      eventApplyPlatformId: state.eventApplyPlatformId,
      eventHost: state.eventHost,
      isGuidelineChecked: state.isGuidelineChecked,
      eventApplyUrl: state.eventApplyUrl,
      eventNm: state.eventNm,
      eventApplyTypeId: state.eventApplyTypeId,
      eventContent: submitValues.eventContent,
      eventHint: submitValues.eventHint,
      eventDtRange: {
        eventStartDt: state.eventDtRange.eventStartDt,
        eventEndDt: state.eventDtRange.eventEndDt,
      },
      eventImageFile: state.eventImageFile,
      eventImageFileId: state.eventImageFileId,
      eventThumbnailImageFileId: state.eventThumbnailImageFileId,
      eventAnnouncementDt: state.eventAnnouncementDt,
      keywordList: state.keywordList,
    };

    // 등록
    if (isNew) {
      const isConfirm = await openConfirmRegister();
      isConfirm &&
        registerEvent
          .mutateAsync({ formValues: eventData })
          .then(async result => {
            await tempSave.clear();
            localStorage.removeItem('event-write-view-state');
            localStorage.removeItem('event-write-data');
            setTimeout(() => {
              handleNextPage(result.eventId);
            }, 0);
          })
          .catch(ex => {
            openAlertError(ex.message);
          });
    }
    // 수정
    else {
      const compareData = localStorage.getItem('init-event-write-data');
      const compareDataObj = JSON.parse(compareData);
      if (isObjectsDifferent(compareDataObj, eventData)) {
        const isConfirm = await openConfirmModify();
        isConfirm &&
          modifyEvent
            .mutateAsync({ eventId, formValues: eventData })
            .then(async () => {
              handleNextPage(eventId);
            })
            .catch(async ex => {
              openAlertError(ex.message);
            })
            .finally(() => {
              removeEventWriteData();
              removeEventWriteViewState();
            });
      } else {
        handleNextPage(eventId);
      }
    }
  };

  const onFormInvalid = (invalidFields: unknown) => {
    const firstFieldName = Object.keys(
      invalidFields as object,
    )[0] as keyof Event.WriteRenewal.EventWriteStep4;
    const firstField = document.getElementsByName(firstFieldName)[0];
    firstField && firstField.scrollIntoView({ block: 'center' });
  };

  const handleNextPage = (eventId: number) => {
    setTimeout(() => {
      if (isNew) {
        if (bonusPoint?.firstWrite) {
          navigate(`/event/${eventId}/write/end/first`);
        } else if (bonusPoint?.weekend) {
          navigate(`/event/${eventId}/write/end/weekend`);
        } else {
          navigate(`/event/${eventId}/write/end/default`);
        }
      } else {
        msgService.postMessage({
          type: 'squeeze-page',
          payload: { startUri: `/event/${eventId}`, endUri: `/event/${eventId}/modify/step3` },
        });

        setTimeout(() => {
          navigate(`/event/${eventId}`, { replace: true });
        }, 100);
      }
    }, 10);
  };

  useEffect(() => {
    if (isNew && window.Platform?.os === 'ios') {
      setTimeout(() => {
        hintInputRef.current.focus();
      }, 100);
    }
  }, []);

  useObjectChangeObserver(curFormValues, ({ changedFieldName }) => {
    // 필드 변경 시 해당 필드의 에러 제거
    clearErrors(changedFieldName as keyof Event.WriteRenewal.EventWriteStep4);
  });

  useEffect(() => {
    setEventWriteData({ ...initValues, ...curFormValues });
  }, [setEventWriteData, initValues, curFormValues]);

  const confirmCallback = useCallback(
    async () => setEventWriteData({ ...initValues, ...curFormValues }),
    [setEventWriteData, initValues, curFormValues],
  );

  usePrompt({
    when: false,
    confirmCallback,
  });

  return {
    msgService,
    isNew,
    control,
    trigger,
    isButtonEnabled,
    isKeyboardVisible,
    setIsKeyboardVisible,
    hintInputRef,
    eventContentRef,
    handleSubmit: handleSubmit(onFormValid, onFormInvalid),
    navigate,
    setError,
  };
};
export default useEventWriteStep4;
