import { eventStore } from 'stores';
import useEventWrite from './useEventWrite';
import { useForm } from 'react-hook-form';
import { Event } from 'types';
import { yupResolver } from '@hookform/resolvers/yup';
import { eventWriteStep2Schema } from '../schema';
import dayjs from 'dayjs';
import { useCallback, useEffect } from 'react';
import usePrompt from 'hooks/usePrompt';

const useEventWriteStep2 = () => {
  const {
    msgService,
    navigate,
    eventId,
    isNew,
    viewState,
    setEventWriteData,
    setEventWriteViewState,
    modal,
    initValues,
  } = useEventWrite();
  const { openSelectEventApplyTypeId } = modal;
  const { applyTypes } = eventStore();
  const channel = new BroadcastChannel('calendar-result');

  console.debug('step2 init', initValues);

  // form
  const {
    control,
    getValues,
    setValue,
    formState: { errors },
    handleSubmit,
    watch,
  } = useForm<Event.WriteRenewal.EventWriteStep2>({
    resolver: yupResolver(eventWriteStep2Schema),
    defaultValues: {
      eventApplyTypeId: initValues.eventApplyTypeId,
      eventDtRange:
        initValues.eventDtRange?.eventStartDt && initValues.eventDtRange?.eventEndDt
          ? initValues.eventDtRange
          : {
              eventStartDt: dayjs().format('YYYY-MM-DD'),
              eventEndDt: dayjs().add(4, 'day').format('YYYY-MM-DD'),
            },
      eventAnnouncementDt: initValues.eventAnnouncementDt,
    },
  });
  const curFormValues = watch();
  const { eventApplyTypeId } = curFormValues;

  const onSubmit = async (data: Event.WriteRenewal.EventWriteStep2) => {
    const nextData = {
      ...initValues,
      ...data,
    };
    // 이벤트 정보 저장
    setEventWriteData(nextData);

    // localStorage 동기화 대기
    await new Promise(resolve => setTimeout(resolve, 150));

    if (!isNew) {
      return navigate(`/event/${eventId}/modify/step3`);
    }

    if (viewState.step2) {
      navigate('/event/0/write/step3');
    } else {
      viewState.step2 = true;
      setEventWriteViewState(viewState);
      msgService.postMessage({
        type: 'show-animation',
        payload: { url: '/event/0/write/step3' },
      });
    }
  };

  const handleDateRangeClick = () => {
    (document.activeElement as HTMLElement)?.blur();
    const currentRange = getValues('eventDtRange') || { eventStartDt: '', eventEndDt: '' };
    const url = `/event/write/calendar?mode=range&start=${currentRange.eventStartDt || ''}&end=${currentRange.eventEndDt || ''}`;
    window.open(url);
  };

  const handleAnnouncementDateClick = () => {
    (document.activeElement as HTMLElement)?.blur();
    const currentAnnouncementDate =
      getValues('eventAnnouncementDt') || getValues('eventDtRange.eventEndDt');
    const url = `/event/write/calendar?mode=single&date=${currentAnnouncementDate}&end=${getValues('eventDtRange.eventEndDt')}`;
    window.open(url);
  };

  // step2에서 뒤로가기 신호 수신 처리
  useEffect(() => {
    const handleBackNavigation: EventListener = (event: globalThis.Event) => {
      try {
        const messageEvent = event as MessageEvent;
        const data =
          typeof messageEvent.data === 'string' ? JSON.parse(messageEvent.data) : messageEvent.data;

        if (data.type === 'back-navigation') {
          localStorage.setItem('step2-back-to-step1', Date.now().toString());
        }
      } catch (e) {
        console.error('step2 메시지 파싱 오류:', e);
      }
    };

    // 앱에서 보내는 메시지 감지
    msgService.receive(handleBackNavigation);

    return () => {
      msgService.detach(handleBackNavigation);
    };
  }, [msgService]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const { startDate, endDate, mode, date } = event.data;

      if (mode === 'range' && startDate && endDate) {
        setValue(
          'eventDtRange',
          { eventStartDt: startDate, eventEndDt: endDate },
          { shouldValidate: true, shouldDirty: true },
        );
        setValue('eventAnnouncementDt', '');
      } else if (mode === 'single' && date) {
        setValue('eventAnnouncementDt', date, { shouldValidate: true, shouldDirty: true });
      }
    };

    channel.addEventListener('message', handleMessage);
    return () => {
      channel.removeEventListener('message', handleMessage);
    };
  }, [setValue]);

  useEffect(() => {
    console.debug('step2 curfrom', curFormValues);
    setEventWriteData({ ...initValues, ...curFormValues });
  }, [setEventWriteData, initValues, curFormValues]);

  const confirmCallback = useCallback(async () => {
    setEventWriteData({ ...initValues, ...curFormValues });
  }, [setEventWriteData, initValues, curFormValues]);
  usePrompt({
    when: false,
    confirmCallback,
  });

  return {
    isNew,
    control,
    errors,
    applyTypes,
    eventApplyTypeId,
    navigate,
    handleSubmit: handleSubmit(onSubmit),
    handleDateRangeClick,
    handleAnnouncementDateClick,
    setValue,
    dateFormat: (value: string) => (value ? dayjs(value).format('M월 D일 (dd)') : ''),
    dateFormatYYYYMMDD: (value: string) =>
      value ? dayjs(value).format('YYYY년 MM월 DD일 (dd)') : '',
    openSelectEventApplyTypeId,
  };
};
export default useEventWriteStep2;
