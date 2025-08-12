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
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';
import { Controller, useForm, SubmitHandler } from 'react-hook-form';
import EventUPhotoPicker from '../../../../components/forms/EventUPhotoPicker';
import {
  detailFormDefaultValues as baseDefaultValues,
  UPLOAD,
} from '../../../../constants/eventWrite';
import { fileUtils, parserUtils } from '../../../../utils';
import { Event } from '../../../../types';
import { yupResolver } from '@hookform/resolvers/yup';
import { PostMessageService } from '../../../../services';
import { eventWriteStep1Schema } from '../schema';
import useEventQuery from '../../../../queries/useEventQuery';
import useImgCrop from '../../../../hooks/useImgCrop.hook';
import { useEffect, useState, useMemo, useRef } from 'react';
import { useParams } from 'react-router-dom';
import useDetailFormModal from 'pages/event/renewalWrite/hook/useEventWriteModal';
import { useObjectChangeObserver } from 'hooks/useObjectChangeObserver';
import urlIcon from 'assets/icons/ico-link.png';
import { snackbarStore } from 'stores';
import { useTempSave } from 'hooks/useTempSave.hook';
import imgCoin from 'assets/images/pages/event/img_coin.png';
import { usePostMessage } from 'hooks';

const msgService = new PostMessageService();

const EventWriteStep1 = () => {
  // const webviewNavigator = useNavigate();
  const navigate = useCustomNavigate();
  const { openCropBase64 } = useImgCrop(msgService);
  const { openConfirmOnBackPress } = useDetailFormModal(msgService);
  const { openToSnackbar } = snackbarStore();
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const tempSave = useTempSave(msgService);
  const pathParams = useParams();
  const eventId = Number(pathParams.eventId) || 0;
  const isNew = eventId === 0;

  const getInitialValues = () => {
    const data = localStorage.getItem('event-write-data');
    return data ? JSON.parse(data) : {};
  };

  const initValues = useMemo(getInitialValues, []);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'event_view_write_step1' });

    // if (isNew) {
    //   const currentData = getInitialValues();
    //   const nextData: Partial<Event.WriteRenewal.EventWriteFormValues> = {};
    //
    //   step1Fields.forEach(field => {
    //     if (currentData[field]) {
    //       (nextData as any)[field] = currentData[field];
    //     }
    //   });
    //   // platform, host, terms 정보는 유지
    //   if (currentData.eventApplyPlatformId) {
    //     nextData.eventApplyPlatformId = currentData.eventApplyPlatformId;
    //   }
    //   if (currentData.eventHost) {
    //     nextData.eventHost = currentData.eventHost;
    //   }
    //   if (currentData.isGuidelineChecked) {
    //     nextData.isGuidelineChecked = currentData.isGuidelineChecked;
    //   }
    //   localStorage.setItem('event-write-data', JSON.stringify(nextData));
    // }
  }, [isNew]);

  const uploadImages = useEventQuery.useUploadEventImagesQuery();
  const { mutateAsync: checkUrlDuplication } = useEventQuery.useCheckUrlDuplicationQuery();

  const [shouldBlock, setShouldBlock] = useState<boolean>(false);
  const eventNmInputRef = useRef<HTMLInputElement>(null);
  const eventApplyUrlInputRef = useRef<HTMLInputElement>(null);

  const {
    control,
    setValue,
    handleSubmit,
    watch,
    clearErrors,
    setError,
    trigger,
    formState: { isDirty },
  } = useForm<Event.WriteRenewal.EventWriteStep1>({
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    shouldFocusError: true,
    defaultValues: {
      eventNm: initValues.eventNm,
      eventApplyUrl: initValues.eventApplyUrl,
      eventImageFile: initValues.eventImageFile,
      eventImageFileId: initValues.eventImageFileId,
      eventThumbnailImageFileId: initValues.eventThumbnailImageFileId,
    },
    resolver: yupResolver(eventWriteStep1Schema),
  });

  const eventNmValue = watch('eventNm');
  const eventApplyUrlValue = watch('eventApplyUrl');
  const curFormValues = watch();

  const isButtonEnabled =
    !!eventNmValue &&
    eventNmValue.trim().length >= 2 &&
    !!eventApplyUrlValue &&
    eventApplyUrlValue.trim().length >= 7;

  const onFormValid: SubmitHandler<Event.WriteRenewal.EventWriteStep1> = async data => {
    // URL 중복 검사
    const isUrlDuplicated = await checkUrlDuplication({ url: data.eventApplyUrl, eventId });
    if (isUrlDuplicated) {
      setError('eventApplyUrl', {
        type: 'server',
        message: '이미 해당 주소로 등록된 이벤트가 있어요',
      });
      return;
    }

    try {
      let finalUrl = data.eventApplyUrl || '';
      if (finalUrl && !/^https?:\/\//i.test(finalUrl)) {
        finalUrl = `https://${finalUrl}`;
      }
      const { eventImageFileId, eventThumbnailImageFileId } = curFormValues;

      const currentData = getInitialValues();
      const nextData = {
        ...currentData,
        ...data,
        eventApplyUrl: finalUrl,
        eventImageFileId,
        eventThumbnailImageFileId,
      };

      // 이벤트 정보 저장
      localStorage.setItem('event-write-data', JSON.stringify(nextData));

      if (!isNew) {
        // 수정 시 이벤트 상세 정보 저장
        // sessionStorage.setItem('modify-event-detail', JSON.stringify(nextData));
        // return webviewNavigator(`/event/${eventId}/modify/step2`);
        return navigate(`/event/${eventId}/modify/step2`);
      }

      const viewState = JSON.parse(localStorage.getItem('event-write-view-state') || '{}');
      if (viewState.step1) {
        // 임시저장이 돼 있을 경우에만 뒤로가기 방지 해제
        // const tempSave = JSON.parse(localStorage.getItem('temp-save') || '{}');
        // if (tempSave.flag) setShouldBlock(false);
        navigate(`/event/0/write/step2`);
      } else {
        viewState.step1 = true;
        localStorage.setItem('event-write-view-state', JSON.stringify(viewState));
        msgService.postMessage({
          type: 'show-animation',
          payload: { url: '/event/0/write/step2' },
        });
      }
    } catch (e) {
      console.error(e);
      openToSnackbar('오류가 발생했어요. 잠시 후 다시 시도해 주세요.');
    }
  };

  useEffect(() => {
    if (!isNew) {
      setShouldBlock(true);
    }
    setTimeout(() => {
      if (window.Platform.os === 'ios' && isNew) eventNmInputRef.current.focus();
    }, 100);
  }, [isNew]);

  useObjectChangeObserver(curFormValues, ({ changedFieldName }) => {
    // 필드 변경 시 해당 필드의 에러 제거
    clearErrors(changedFieldName as keyof Event.WriteRenewal.EventWriteStep1);
    // 필드 변경 시 뒤로가기 방지
    setShouldBlock(true);
  });

  // isDirty 상태가 변경될 때 shouldBlock 업데이트
  useEffect(() => {
    if (isDirty) {
      setShouldBlock(true);
    }
  }, [isDirty]);

  useEffect(() => {
    const onReceiveWannaGoBack = async () => {
      (document.activeElement as HTMLElement)?.blur();
      const currentData = getInitialValues();
      localStorage.setItem(
        'event-write-data',
        JSON.stringify({ ...currentData, ...curFormValues }),
      );
      if (!isNew) {
        if (!shouldBlock) return;
        msgService.postMessage({ type: 'dont-go-back', payload: null });
        const isConfirm = await openConfirmOnBackPress(isNew);
        if (isConfirm) {
          setShouldBlock(false);
          localStorage.removeItem('event-write-data');
          setTimeout(() => {
            navigate(-1);
          }, 100);
          // msgService.postMessage({ type: 'close-page', payload: {} });
          // msgService.postMessage({
          //   type: 'squeeze-page',
          //   payload: { startUri: `/event/${eventId}/modify/step1` },
          // });
        }
      } else {
        // const tempSave = JSON.parse(localStorage.getItem('temp-save') || '{}');
        // if (!shouldBlock || tempSave.flag) {
        //   localStorage.removeItem('temp-save');
        //   return;
        // }
        const viewState = JSON.parse(localStorage.getItem('event-write-view-state') || '{}');
        msgService.postMessage({ type: 'dont-go-back', payload: null });
        const isConfirm = await openConfirmOnBackPress(isNew);
        if (isConfirm) {
          await tempSave.set({
            ...currentData,
            ...curFormValues,
            step: viewState,
          });
          msgService.postMessage({
            type: 'squeeze-page',
            payload: { startUri: '/event/write/entry' },
          });
        }
      }
    };

    window.addEventListener('wanna-go-back', onReceiveWannaGoBack);
    return () => window.removeEventListener('wanna-go-back', onReceiveWannaGoBack);
  }, [isNew, openConfirmOnBackPress, tempSave, isDirty, shouldBlock, msgService, setShouldBlock]);

  // 임시 저장
  // useEffect(() => {
  //   const onReceiveTempSave = async () => {
  //     const result = await tempSave.set({
  //       ...initValues,
  //       ...curFormValues,
  //       step: initValues?.step && initValues.step > 1 ? initValues.step : 1,
  //     });
  //     // 현재 포커스된 요소에서 포커스 아웃 처리
  //     if (document.activeElement instanceof HTMLElement) {
  //       (document.activeElement as HTMLElement).blur();
  //     }
  //     !!result && setShouldBlock(false);
  //     if (!!result) {
  //       localStorage.setItem('temp-save', JSON.stringify({ flag: true }));
  //       openToSnackbar('임시 저장이 완료되었어요');
  //     } else openToSnackbar('잠시 후 다시 시도해주세요');
  //
  //     logAnalyticsEvent({
  //       eventName: 'event_click_write_draftsave',
  //       params: {
  //         step: 'step1',
  //       },
  //     });
  //   };
  //
  //   window.addEventListener('temp-save', onReceiveTempSave);
  //   return () => window.removeEventListener('temp-save', onReceiveTempSave);
  // }, [curFormValues, initValues, tempSave, openToSnackbar]);

  // useEffect(() => {
  //   const modifyEventDetail = sessionStorage.getItem('modify-event-detail');
  //   if (modifyEventDetail) {
  //     reset(JSON.parse(modifyEventDetail));
  //   }
  // }, [isNew, reset]);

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
      <form onSubmit={handleSubmit(onFormValid)}>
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
                  inputMode="email"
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
