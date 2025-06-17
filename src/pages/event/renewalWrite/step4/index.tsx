import EventUTypography from '../../../../components/typography/EventUTypography';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { EventUBtn, EventUField, EventUInput, EventUTextarea } from '../../../../components';
import { Event } from '../../../../types';
import { yupResolver } from '@hookform/resolvers/yup';
// import { detailFormDefaultValues as defaultValues } from '../../../../constants/eventWrite';
import { banWordApiSchema, eventWriteStep4Schema } from '../schema';
import {
  ChipTextWrap,
  FooterContainer,
  LabelWrap,
  StepProgressBar,
  TitleContainer,
} from '../event.write.style';
import { useParams } from 'react-router-dom';
import useDetailFormModal from '../hook/useEventWriteModal';
import { PostMessageService } from '../../../../services';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import EventUChip from '../../../../components/chips/EventUChip';
import { ValidationError } from 'yup';
import { Box } from '@mui/material';
import styled from '@emotion/styled';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useObjectChangeObserver } from 'hooks/useObjectChangeObserver';
import { useTempSave } from 'hooks/useTempSave.hook';
import useEventQuery from 'queries/useEventQuery';
import imgCoin from '../../../../assets/images/pages/event/img_coin.png';
import { usePostMessage } from 'hooks';

const InputContainer = styled(Box)`
  padding: 0 20px;
`;

const Lifter = styled('div')<{ extraHeight?: number }>`
  height: ${({ extraHeight }) => 84 + (extraHeight ?? 0)}px;
`;

const msgService = new PostMessageService();

const EventWriteStep4 = () => {
  // const webviewNavigator = useNavigate();
  const navigate = useCustomNavigate();
  const pathParams = useParams();
  const tempSave = useTempSave(msgService);
  const { logAnalyticsEvent } = usePostMessage(msgService);

  const getInitialValues = () => {
    const data = localStorage.getItem('event-write-data');
    return data ? JSON.parse(data) : {};
  };

  const initValues = useMemo(getInitialValues, []);

  const { openConfirmRegister, openConfirmModify, openAlertError } = useDetailFormModal(msgService);

  // const { openToSnackbar } = snackbarStore();

  const eventId = Number(pathParams.eventId) || 0;
  const isNew = eventId === 0;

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
  const eventContentValue = watch('eventContent');

  const isButtonEnabled = eventContentValue?.length >= 10;

  const [isKeyboardVisible, setIsKeyboardVisible] = useState<boolean>(false);
  const hintInputRef = useRef<HTMLInputElement>();
  const eventContentRef = useRef<HTMLTextAreaElement>();

  const isObjectsDifferent = (obj1: any, obj2: any): boolean => {
    // null 체크
    if (obj1 === null && obj2 === null) return false;
    if (obj1 === null || obj2 === null) return true;

    // 타입 체크
    if (typeof obj1 !== typeof obj2) return true;

    // 객체가 아닌 경우 직접 비교
    if (typeof obj1 !== 'object') return obj1 !== obj2;

    // 배열인 경우
    if (Array.isArray(obj1)) {
      if (!Array.isArray(obj2) || obj1.length !== obj2.length) return true;
      return obj1.some((item, index) => isObjectsDifferent(item, obj2[index]));
    }

    // 객체인 경우
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    if (keys1.length !== keys2.length) return true;

    return keys1.some(key => {
      if (!(key in obj2)) return true;
      return isObjectsDifferent(obj1[key], obj2[key]);
    });
  };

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

    const state = getInitialValues();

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
            handleNextPage(result.eventId);
          })
          .catch(ex => {
            openAlertError(ex.message);
          });
    }
    // 수정
    else {
      const compareData = localStorage.getItem('init-event-write-data');
      const compareDataObj = JSON.parse(compareData);
      msgService.postMessage({
        type: 'squeeze-page',
        payload: { startUri: `/event/${eventId}`, endUri: `/event/${eventId}` },
      });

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
              localStorage.removeItem('init-event-write-data');
              localStorage.removeItem('event-write-data');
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
    if (isNew) {
      if (bonusPoint?.firstWrite) {
        navigate(`/event/${eventId}/write/end/first`);
      } else if (bonusPoint?.weekend) {
        navigate(`/event/${eventId}/write/end/weekend`);
      } else {
        navigate(`/event/${eventId}/write/end/default`);
      }
    } else {
      navigate(`/event/${eventId}`, { replace: true });
    }
  };

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write_step4' });
  }, [isNew]);

  useEffect(() => {
    if (isNew && window.Platform.os === 'ios') {
      setTimeout(() => {
        hintInputRef.current.focus();
      }, 100);
    }
  }, []);

  // TODO 공통
  useObjectChangeObserver(curFormValues, ({ changedFieldName }) => {
    // 필드 변경 시 해당 필드의 에러 제거
    clearErrors(changedFieldName as keyof Event.WriteRenewal.EventWriteStep4);
  });

  // 임시 저장
  // useEffect(() => {
  //   const onReceiveTempSave = async () => {
  //     const currentData = getInitialValues();
  //     const result = await tempSave.set({
  //       ...currentData,
  //       ...(curFormValues as Event.WriteRenewal.EventWriteStep4),
  //       step: 4,
  //     });
  //
  //     // 현재 포커스된 요소에서 포커스 아웃 처리
  //     if (document.activeElement instanceof HTMLElement) {
  //       (document.activeElement as HTMLElement).blur();
  //     }
  //
  //     if (result) {
  //       localStorage.setItem('temp-save', JSON.stringify({ flag: true }));
  //       openToSnackbar('임시 저장이 완료되었어요');
  //     } else openToSnackbar('잠시 후 다시 시도해주세요');
  //
  //     logAnalyticsEvent({
  //       eventName: 'event_click_write_draftsave',
  //       params: {
  //         step: 'step4',
  //       },
  //     });
  //   };
  //
  //   window.addEventListener('temp-save', onReceiveTempSave);
  //   return () => window.removeEventListener('temp-save', onReceiveTempSave);
  // }, [curFormValues, tempSave, openToSnackbar, logAnalyticsEvent]);

  // useEffect(() => {
  //   const onKeyboardVisible = async (e: Event) => {
  //     const data = e as CustomEvent<Message.KeyboardEvent>;
  //     setIsKeyboardVisible(data.detail.isVisible);
  //   };
  //
  //   window.eventTarget.addEventListener('keyboard', onKeyboardVisible);
  //   return () => {
  //     window.eventTarget.removeEventListener('keyboard', onKeyboardVisible);
  //   };
  // }, []);

  // useEffect(() => {
  //   const sessionState = sessionStorage.getItem('modify-event-detail');
  //   if (sessionState) {
  //     reset(JSON.parse(sessionState));
  //   }
  // }, [isNew, reset]);

  useEffect(() => {
    const onReceiveWannaGoBack = async () => {
      // if (!isNew) {
      //   msgService.postMessage({ type: 'dont-go-back', payload: null });
      //   setStorageData();
      //   webviewNavigator(-1);
      // } else if (isNew) {
      // msgService.postMessage({ type: 'dont-go-back', payload: null });
      const currentData = getInitialValues();
      console.log('curFormValues : ', curFormValues);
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
  //     eventHint: getValues('eventHint'),
  //     eventContent: getValues('eventContent'),
  //   };
  //   sessionStorage.setItem('modify-event-detail', JSON.stringify(completeState));
  // };

  const renderButton = () => {
    return isNew ? (
      <EventUBtn buttontype="primaryFilled" type="submit" disabled={!isButtonEnabled} fullWidth>
        완료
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
        <EventUBtn buttontype="primaryFilled" type="submit" disabled={!isButtonEnabled} fullWidth>
          완료
        </EventUBtn>
      </>
    );
  };

  return (
    <form onSubmit={handleSubmit(onFormValid, onFormInvalid)}>
      <TitleContainer>
        <EventUTypography typographyKey="subHeadingB">
          이벤트에 대한 설명이 있나요?
        </EventUTypography>
        <EventUTypography typographyKey="subHeadingB" colorKey="brand50">
          참여방법/정답
          <EventUTypography typographyKey="subHeadingB" inline>
            이 있다면
          </EventUTypography>
        </EventUTypography>
        <ChipTextWrap>
          <EventUTypography typographyKey="subHeadingB">입력해 주세요</EventUTypography>
          <EventUChip
            chiptype="outlinedPoint"
            label={
              <LabelWrap>
                <img src={imgCoin} alt="" width={18} />
                +20P
              </LabelWrap>
            }
          />
        </ChipTextWrap>
      </TitleContainer>
      <InputContainer>
        <Controller
          name="eventHint"
          control={control}
          render={({ field, fieldState: { error } }) => (
            <EventUField light descLeft={error?.message} error={!!error}>
              <EventUInput
                {...field}
                ref={hintInputRef}
                placeholder="정답을 입력해 주세요 (선택 사항)"
                error={!!error}
                maxLength={30}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    eventContentRef.current?.focus();
                  }
                }}
              />
            </EventUField>
          )}
        />
        <Controller
          name="eventContent"
          control={control}
          render={({ field: { value, onBlur, ...field }, fieldState: { error } }) => (
            <EventUField
              light
              descLeft={error?.message}
              error={!!error}
              descRight={`${value ? value.length : 0}/${500}`}>
              <EventUTextarea
                {...field}
                ref={eventContentRef}
                placeholder={`이벤트 설명/참여 방법을 간단하게 입력해 주세요. 텍스트 복사/붙여넣기도 가능해요!\n\n잘못된 허위 정보, 게시글 정책의 위반되는 내용의 게시글은 제한될 수 있어요.`}
                minRows={6}
                value={value}
                error={!!error}
                maxLength={500}
                onFocus={() => {
                  setIsKeyboardVisible(true);
                }}
                onBlur={async () => {
                  await trigger('eventContent'); // 포커스 아웃 시 유효성 검사 트리거
                  setIsKeyboardVisible(false);
                  try {
                    await banWordApiSchema.validate(value);
                  } catch (error) {
                    if (error instanceof ValidationError) {
                      setError('eventContent', { type: error.type, message: error.message });
                    }
                  }
                }}
              />
            </EventUField>
          )}
        />
      </InputContainer>
      <Lifter extraHeight={msgService.platform.os === 'android' && isKeyboardVisible ? 250 : 50} />
      <StepProgressBar variant="determinate" value={100} />
      <FooterContainer>{renderButton()}</FooterContainer>
    </form>
  );
};

export default EventWriteStep4;
