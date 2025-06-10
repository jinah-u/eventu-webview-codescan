import EventUTypography from '../../../../components/typography/EventUTypography';
import {
  EventUBtn,
  EventUChip,
  EventUField,
  EventUInput,
  EventUSelect,
} from '../../../../components';
import { Controller, useForm } from 'react-hook-form';
import { PostMessageService } from '../../../../services';
import { eventStore, snackbarStore } from '../../../../stores';
import useDetailFormModal from '../hook/useEventWriteModal';
import { yupResolver } from '@hookform/resolvers/yup';
import { Event } from '../../../../types';
import { eventWriteStep2Schema } from '../schema';
import {
  ChipTextWrap,
  FooterContainer,
  StepProgressBar,
  TitleContainer,
  PageContainer,
  LabelWrap,
} from '../event.write.style';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import styled from '@emotion/styled';
import dayjs from 'dayjs';
import { Box } from '@mui/material';
import { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTempSave } from 'hooks/useTempSave.hook';
import imgCoin from '../../../../assets/images/pages/event/img_coin.png';
import icoClose from 'assets/icons/ico_close_circle.png';
import { usePostMessage } from 'hooks';

const DateRangeContainer = styled(Box)`
  display: flex;
  align-items: center;
  gap: 7px;
`;

const StyledFieldWrapper = styled(Box)`
  flex: 1;
  min-width: 0;
`;

const StyledTypographyWrapper = styled(Box)`
  margin-bottom: 4px;
  display: block;
`;

const ItemWrapper = styled(Box)`
  padding: 0 20px;
`;

const msgService = new PostMessageService();
const channel = new BroadcastChannel('calendar-result');

// const step2Fields: (keyof Event.WriteRenewal.EventWriteStep2)[] = [
//   'eventApplyTypeId',
//   'eventDtRange',
//   'eventAnnouncementDt',
// ];

const EventWriteStep2 = () => {
  // const webviewNavigator = useNavigate();
  const navigate = useCustomNavigate();
  const tempSave = useTempSave(msgService);
  const pathParams = useParams();
  const { openSelectEventApplyTypeId } = useDetailFormModal(msgService);
  const { openToSnackbar } = snackbarStore();
  const { applyTypes } = eventStore();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const eventId = Number(pathParams.eventId) || 0;
  const isNew = eventId === 0;

  const getInitialValues = () => {
    const data = localStorage.getItem('event-write-data');
    console.log('data :', data);
    return data ? JSON.parse(data) : {};
  };

  const initValues = useMemo(getInitialValues, []);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write_step2' });

    // if (isNew) {
    //   const currentData = getInitialValues();
    //   const nextData: Partial<Event.WriteRenewal.EventWriteFormValues> = {
    //     eventApplyPlatformId: currentData.eventApplyPlatformId,
    //     eventHost: currentData.eventHost,
    //     isGuidelineChecked: currentData.isGuidelineChecked,
    //     eventNm: currentData.eventNm,
    //     eventApplyUrl: currentData.eventApplyUrl,
    //     eventImageFile: currentData.eventImageFile,
    //     eventImageFileId: currentData.eventImageFileId,
    //     eventThumbnailImageFileId: currentData.eventThumbnailImageFileId,
    //   };
    //
    //   step2Fields.forEach(field => {
    //     if (currentData[field]) {
    //       (nextData as any)[field] = currentData[field];
    //     }
    //   });
    //   localStorage.setItem('event-write-data', JSON.stringify(nextData));
    // }
  }, [isNew]);

  const {
    control,
    getValues,
    setValue,
    formState: { errors },
    handleSubmit,
    watch,
    reset,
  } = useForm<Event.WriteRenewal.EventWriteStep2>({
    resolver: yupResolver(eventWriteStep2Schema),
    mode: 'onSubmit',
    defaultValues: {
      eventApplyTypeId: initValues.eventApplyTypeId,
      eventDtRange: initValues.eventDtRange ?? {
        eventStartDt: dayjs().format('YYYY-MM-DD'),
        eventEndDt: dayjs().add(4, 'day').format('YYYY-MM-DD'),
      },
      eventAnnouncementDt: initValues.eventAnnouncementDt,
    },
  });

  const curFormValues = watch();
  const eventApplyTypeId = watch('eventApplyTypeId');

  const onSubmit = (data: Event.WriteRenewal.EventWriteStep2) => {
    const nextData = {
      ...getInitialValues(),
      ...data,
    };
    console.log('data ', data);

    console.log('nd ', nextData);

    // 이벤트 정보 저장
    localStorage.setItem('event-write-data', JSON.stringify(nextData));

    if (!isNew) {
      // setStorageData();
      // return webviewNavigator(`/event/${eventId}/modify/step3`);
      return navigate(`/event/${eventId}/modify/step3`);
    }

    const viewState = JSON.parse(localStorage.getItem('event-write-view-state') || '{}');
    if (viewState.step2) {
      navigate('/event/0/write/step3');
    } else {
      viewState.step2 = true;
      localStorage.setItem('event-write-view-state', JSON.stringify(viewState));
      msgService.postMessage({
        type: 'show-animation',
        payload: { url: '/event/0/write/step3' },
      });
    }
  };

  const handleDateRangeClick = () => {
    const currentRange = getValues('eventDtRange') || { eventStartDt: '', eventEndDt: '' };
    const url = `/event/write/calendar?mode=range&start=${currentRange.eventStartDt || ''}&end=${currentRange.eventEndDt || ''}`;
    window.open(url);
  };

  const handleAnnouncementDateClick = () => {
    const currentAnnouncementDate =
      getValues('eventAnnouncementDt') || getValues('eventDtRange.eventEndDt');
    const url = `/event/write/calendar?mode=single&date=${currentAnnouncementDate}&end=${getValues('eventDtRange.eventEndDt')}`;
    window.open(url);
  };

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

  // 임시 저장
  useEffect(() => {
    const onReceiveTempSave = async () => {
      const currentStep = Math.max(initValues.step || 0, 2);
      const saveData = {
        ...initValues,
        ...(curFormValues as Event.WriteRenewal.EventWriteStep2),
        step: currentStep,
      };
      const result = await tempSave.set(saveData);
      // 현재 포커스된 요소에서 포커스 아웃 처리
      if (document.activeElement instanceof HTMLElement) {
        (document.activeElement as HTMLElement).blur();
      }
      if (result) {
        // setShouldBlock(false);
        reset(saveData); //
        localStorage.setItem('temp-save', JSON.stringify({ flag: true }));
        openToSnackbar('임시 저장이 완료되었어요');
      } else {
        openToSnackbar('잠시 후 다시 시도해주세요');
      }
      logAnalyticsEvent({
        eventName: 'event_click_write_draftsave',
        params: {
          step: 'step2',
        },
      });
    };

    window.addEventListener('temp-save', onReceiveTempSave);
    return () => window.removeEventListener('temp-save', onReceiveTempSave);
  }, [curFormValues, tempSave, openToSnackbar, initValues, reset]);

  // useEffect(() => {
  //   if (!isNew) {
  //     const modifyEventDetail = sessionStorage.getItem('modify-event-detail');
  //     if (modifyEventDetail) {
  //       reset(JSON.parse(modifyEventDetail));
  //     }
  //   }
  // }, [isNew, reset]);

  useEffect(() => {
    const onReceiveWannaGoBack = async () => {
      // if (!isNew) {
      //   msgService.postMessage({ type: 'dont-go-back', payload: null });
      //   setStorageData();
      //   webviewNavigator(-1);
      // } else if (isNew) {
      const currentData = getInitialValues();
      console.log('currentData : ', currentData);
      localStorage.setItem(
        'event-write-data',
        JSON.stringify({ ...currentData, ...curFormValues }),
      );
      // }
    };
    window.addEventListener('wanna-go-back', onReceiveWannaGoBack);
    return () => window.removeEventListener('wanna-go-back', onReceiveWannaGoBack);
  }, [isNew, msgService, curFormValues]);

  // const setStorageData = () => {
  //   const sessionState = sessionStorage.getItem('modify-event-detail');
  //   const completeState = {
  //     ...(sessionState ? JSON.parse(sessionState) : {}),
  //     eventApplyTypeId: getValues('eventApplyTypeId'),
  //     eventDtRange: getValues('eventDtRange'),
  //     eventAnnouncementDt: getValues('eventAnnouncementDt'),
  //   };
  //   sessionStorage.setItem('modify-event-detail', JSON.stringify(completeState));
  // };

  const renderButton = () => {
    return isNew ? (
      <EventUBtn buttontype="primaryFilled" type="submit" fullWidth disabled={!eventApplyTypeId}>
        다음
      </EventUBtn>
    ) : (
      <>
        <EventUBtn
          buttontype="primaryFilled2"
          fullWidth
          onClick={() => {
            // setStorageData();
            // webviewNavigator(-1);
            navigate(-1);
          }}>
          이전
        </EventUBtn>
        <EventUBtn buttontype="primaryFilled" type="submit" fullWidth disabled={!eventApplyTypeId}>
          다음
        </EventUBtn>
      </>
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PageContainer>
        <TitleContainer>
          <EventUTypography typographyKey="subHeadingB">이벤트를 진행하는</EventUTypography>
          <ChipTextWrap>
            <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
              응모방법
              <EventUTypography typographyKey="subHeadingB" inline>
                을 선택해주세요
              </EventUTypography>
            </EventUTypography>
            <EventUChip
              chiptype="outlinedPoint"
              label={
                <LabelWrap>
                  <img src={imgCoin} alt="" width={18} />
                  +10P
                </LabelWrap>
              }
            />
          </ChipTextWrap>
        </TitleContainer>
        <ItemWrapper>
          <Controller
            name="eventApplyTypeId"
            control={control}
            render={({ field: { value, ...field }, fieldState: { error } }) => (
              <EventUField light descLeft={error?.message} error={!!error}>
                <EventUSelect
                  {...field}
                  placeholder={applyTypes.find(type => type.value === value)?.label}
                  selected={!!value}
                  onClick={async () => {
                    const result = await openSelectEventApplyTypeId(applyTypes, value);
                    field.onChange(result);
                  }}
                  error={!!error}
                />
              </EventUField>
            )}
          />
        </ItemWrapper>
        <TitleContainer style={{ marginTop: '10px' }}>
          <ChipTextWrap>
            <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
              이벤트 기간
              <EventUTypography typographyKey="subHeadingB" inline>
                을 선택해주세요
              </EventUTypography>
            </EventUTypography>
            <EventUChip
              chiptype="outlinedPoint"
              label={
                <LabelWrap>
                  <img src={imgCoin} alt="" width={18} />
                  +10P
                </LabelWrap>
              }
            />
          </ChipTextWrap>
        </TitleContainer>
        <ItemWrapper>
          <DateRangeContainer>
            <Controller
              name="eventDtRange.eventStartDt"
              control={control}
              render={({ field, fieldState }) => (
                <StyledFieldWrapper>
                  <EventUField light error={!!fieldState.error || !!errors.eventDtRange?.message}>
                    <StyledTypographyWrapper>
                      <EventUTypography typographyKey="body1B">시작일</EventUTypography>
                    </StyledTypographyWrapper>
                    <EventUInput
                      {...field}
                      readOnly
                      placeholder="날짜 선택"
                      value={field.value ? dayjs(field.value).format('M월 D일 (dd)') : ''}
                      onClick={handleDateRangeClick}
                      error={!!fieldState.error || !!errors.eventDtRange?.message}
                    />
                  </EventUField>
                </StyledFieldWrapper>
              )}
            />
            <div
              style={{
                paddingTop: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
              }}>
              <EventUTypography typographyKey="body1B">-</EventUTypography>
            </div>
            <Controller
              name="eventDtRange.eventEndDt"
              control={control}
              render={({ field, fieldState }) => (
                <StyledFieldWrapper>
                  <EventUField
                    light
                    error={!!fieldState.error || !!errors.eventDtRange?.message}
                    descLeft={errors.eventDtRange?.message}>
                    <StyledTypographyWrapper>
                      <EventUTypography typographyKey="body1B">종료일</EventUTypography>
                    </StyledTypographyWrapper>
                    <EventUInput
                      {...field}
                      readOnly
                      placeholder="날짜 선택"
                      value={field.value ? dayjs(field.value).format('M월 D일 (dd)') : ''}
                      onClick={handleDateRangeClick}
                      error={!!fieldState.error || !!errors.eventDtRange?.message}
                    />
                  </EventUField>
                </StyledFieldWrapper>
              )}
            />
          </DateRangeContainer>
        </ItemWrapper>
        <TitleContainer style={{ marginTop: '10px' }}>
          <EventUTypography typographyKey="body1B">당첨자 발표일자(선택)</EventUTypography>
        </TitleContainer>
        <ItemWrapper>
          <Controller
            name="eventAnnouncementDt"
            control={control}
            render={({ field, fieldState }) => (
              <EventUField light descLeft={fieldState.error?.message} error={!!fieldState.error}>
                <EventUInput
                  {...field}
                  readOnly
                  autoComplete="off"
                  placeholder="일정 선택"
                  value={field.value ? dayjs(field.value).format('YYYY년 M월 D일 (dd)') : ''}
                  onClick={handleAnnouncementDateClick}
                  error={!!fieldState.error}
                  endButton={field.value && <img src={icoClose} alt="" width={28} />}
                  onEndButtonClick={() => setValue('eventAnnouncementDt', '')}
                />
              </EventUField>
            )}
          />
        </ItemWrapper>
        <StepProgressBar variant="determinate" value={50} />
        <FooterContainer>{renderButton()}</FooterContainer>
      </PageContainer>
    </form>
  );
};

export default EventWriteStep2;
