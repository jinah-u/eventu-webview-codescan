import useImgCrop from 'hooks/useImgCrop.hook';
import useEventWrite from './useEventWrite';
import { useCallback, useEffect, useRef, useState } from 'react';
import useEventQuery from 'queries/useEventQuery';
import { SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { eventWriteStep1Schema } from '../schema';
import { useObjectChangeObserver } from 'hooks/useObjectChangeObserver';
import usePrompt from 'hooks/usePrompt';
import Event from 'types/event';

const useEventWriteStep1 = () => {
  const {
    msgService,
    navigate,
    isNew,
    eventId,
    openToSnackbar,
    saveTempData,
    setEventWriteData,
    setEventWriteViewState,
    removeEventWriteData,
    viewState,
    squeezePage,
    detailFormDefaultValues,
    UPLOAD,
    modalData,
    isObjectsDifferent,
  } = useEventWrite();

  // read latest stored init values synchronously from localStorage to avoid stale closure
  const readStoredInit = () => {
    try {
      const stored = localStorage.getItem('event-write-data');
      return stored ? JSON.parse(stored) : { keywordList: [] };
    } catch (e) {
      return { keywordList: [] };
    }
  };
  const initValues = readStoredInit();
  const { openCropBase64 } = useImgCrop(msgService);

  const eventNmInputRef = useRef<HTMLInputElement>(null);
  const eventApplyUrlInputRef = useRef<HTMLInputElement>(null);

  const uploadImages = useEventQuery.useUploadEventImagesQuery();
  const { mutateAsync: checkUrlDuplication } = useEventQuery.useCheckUrlDuplicationQuery();

  const [localShouldBlock, setLocalShouldBlock] = useState(false);

  // 폼 훅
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
    defaultValues: {
      eventNm: initValues.eventNm,
      eventApplyUrl: initValues.eventApplyUrl,
      eventImageFile: initValues.eventImageFile,
      eventImageFileId: initValues.eventImageFileId,
      eventThumbnailImageFileId: initValues.eventThumbnailImageFileId,
    },
    resolver: yupResolver(eventWriteStep1Schema),
  });

  // 현재 폼 값
  const curFormValues = watch();
  const { eventImageFileId, eventThumbnailImageFileId, eventApplyUrl, eventNm } = curFormValues;
  // 버튼 활성화 여부
  const isButtonEnabled =
    !!eventNm && eventNm.trim().length >= 2 && !!eventApplyUrl && eventApplyUrl.trim().length >= 7;

  // 폼 제출 핸들러
  const onFormValid: SubmitHandler<Event.WriteRenewal.EventWriteStep1> = useCallback(
    async data => {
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
        // get latest stored init values (may be updated by other steps/components)
        const latestInit = readStoredInit();
        console.debug('step1 onFormValid keywordList', latestInit.keywordList);

        const nextData = {
          ...latestInit,
          ...data,
          eventApplyUrl: finalUrl,
          eventImageFileId,
          eventThumbnailImageFileId,
          keywordList: latestInit.keywordList,
        } as any;

        console.debug('step1 onFormValid', nextData);

        // 이벤트 정보 저장
        setEventWriteData(nextData);

        disabledBlock();

        // localStorage 동기화 대기
        await new Promise(resolve => setTimeout(resolve, 150));

        if (!isNew) {
          return navigate(`/event/${eventId}/modify/step2`);
        }

        if (viewState.step1) {
          navigate(`/event/0/write/step2`);
        } else {
          viewState.step1 = true;
          setEventWriteViewState(viewState);
          msgService.postMessage({
            type: 'show-animation',
            payload: { url: '/event/0/write/step2' },
          });
        }
      } catch (e) {
        console.error(e);
        openToSnackbar('오류가 발생했어요. 잠시 후 다시 시도해 주세요.');
      }
    },
    [
      checkUrlDuplication,
      eventId,
      setError,
      eventImageFileId,
      eventThumbnailImageFileId,
      setEventWriteData,
      isNew,
      viewState,
      navigate,
      setEventWriteViewState,
      msgService,
      openToSnackbar,
    ],
  );

  // step2에서 뒤로가기 플래그 체크
  useEffect(() => {
    const checkBackFlag = () => {
      const flag = localStorage.getItem('step2-back-to-step1');

      if (flag) {
        localStorage.removeItem('step2-back-to-step1');

        const storedData = localStorage.getItem('event-write-data');
        const data = storedData ? JSON.parse(storedData) : {};

        const hasContent =
          (data.eventNm && data.eventNm.trim().length > 0) ||
          (data.eventApplyUrl && data.eventApplyUrl.trim().length > 0);

        // 수정 모드인 경우 초기 데이터와 비교
        if (!isNew) {
          const compareData = localStorage.getItem('init-event-write-data');
          const compareDataObj = JSON.parse(compareData);
          if (isObjectsDifferent(compareDataObj, data)) {
            setLocalShouldBlock(true);
            setTimeout(() => {
              enableBlock();
            }, 100);
          } else {
            setLocalShouldBlock(false);
          }
        } else if (hasContent) {
          // 신규 작성 모드인 경우 내용이 있는지 확인
          setLocalShouldBlock(true);
          setTimeout(() => {
            enableBlock();
          }, 100);
        }
      }
    };

    const interval = setInterval(checkBackFlag, 100);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // 초기 포커스 및 수정 모드 진입 시 차단 활성화
  useEffect(() => {
    if (
      isNew &&
      (initValues.eventNm != null ||
        initValues.eventApplyUrl != null ||
        initValues.eventImageFileId != null)
    ) {
      setLocalShouldBlock(true);
    }
    setTimeout(() => {
      if (window.Platform?.os === 'ios' && isNew) eventNmInputRef.current.focus();
    }, 100);
  }, [isNew, setLocalShouldBlock]);

  useObjectChangeObserver(curFormValues, ({ changedFieldName }) => {
    // 필드 변경 시 해당 필드의 에러 제거
    clearErrors(changedFieldName as keyof Event.WriteRenewal.EventWriteStep1);
    // 필드 변경 시 뒤로가기 방지
    setLocalShouldBlock(true);
  });

  // isDirty 상태가 변경될 때 shouldBlock 업데이트
  useEffect(() => {
    if (isDirty) {
      setLocalShouldBlock(true);
    }
  }, [isDirty, setLocalShouldBlock]);

  const confirmCallback = useCallback(async () => {
    const latestInit = readStoredInit();
    const saveData = {
      ...latestInit,
      ...curFormValues,
      keywordList: latestInit.keywordList,
      step: viewState,
    };
    setEventWriteData(saveData);
    if (!isNew) {
      if (!localShouldBlock) return;
      removeEventWriteData();
      squeezePage({ startUri: `/event/${eventId}` });
    } else {
      console.debug('tepmData', saveData);
      await saveTempData(saveData);
      squeezePage({ startUri: '/event/write/entry' });
    }
  }, [
    isNew,
    curFormValues,
    localShouldBlock,
    viewState,
    setEventWriteData,
    removeEventWriteData,
    saveTempData,
    squeezePage,
    eventId,
  ]);

  // usePrompt 훅 사용
  const { disabledBlock, enableBlock } = usePrompt({
    when: localShouldBlock,
    ...modalData,
    confirmCallback,
  });

  return {
    eventId,
    isNew,
    isButtonEnabled,
    eventApplyUrlInputRef,
    eventNmInputRef,
    handleSubmit: handleSubmit(onFormValid),
    control,
    trigger,
    setValue,
    setError,
    openCropBase64,
    uploadImages,
    detailFormDefaultValues,
    UPLOAD,
    checkUrlDuplication,
  };
};

export default useEventWriteStep1;
