import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { PostMessageService } from 'services';
import { eventStore, snackbarStore } from 'stores';
import Event from 'types/event';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { useTempSave } from 'hooks/useTempSave.hook';
import { detailFormDefaultValues, UPLOAD } from 'constants/eventWrite';
import useDetailFormModal from './useEventWriteModal';
import { useCheckSession } from 'queries/useMemberQuery';
import { usePostMessage } from 'hooks';
import useEventModal from 'pages/event/home/hook/useEventModal';
import { eventUColor } from 'constants/colors';
import { Modal } from 'types';
import memberStore from 'stores/member.store';
import useVisibilityChange from 'hooks/useVisibilityChange.hook';

const useEventWrite = () => {
  // 메시지 서비스
  const msgService = new PostMessageService();
  // 스낵바
  const { openToSnackbar } = snackbarStore();
  // 경로 파라미터
  const pathParams = useParams();
  // type
  const type = pathParams.type || '';
  // 이벤트 ID
  const eventId = Number(pathParams.eventId) || 0;
  // 신규 작성 여부
  const isNew = eventId === 0;
  // localStorage
  const eventWriteDataKey = 'event-write-data';
  const viewStateKey = 'event-write-view-state';
  const setEventWriteData = (value: any) =>
    localStorage.setItem(eventWriteDataKey, JSON.stringify(value));
  const getEventWriteData = () => localStorage.getItem(eventWriteDataKey);
  const removeEventWriteData = () => localStorage.removeItem(eventWriteDataKey);
  const getEventWriteViewState = () => localStorage.getItem(viewStateKey);
  const viewState = JSON.parse(getEventWriteViewState() || '{}');
  const setEventWriteViewState = (step: any) =>
    localStorage.setItem(viewStateKey, JSON.stringify(step));
  const removeEventWriteViewState = () => localStorage.removeItem(viewStateKey);
  // 임시저장 데이터 불러오기
  const getInitialValues = (): Partial<Event.WriteRenewal.EventWriteFormValues> & {
    step?: number;
  } => {
    const data = getEventWriteData();
    return data ? JSON.parse(data) : { keywordList: [] };
  };
  // 초기값
  const [initValues, setInitValues] = useState(getInitialValues());
  // 커스텀 네비게이트
  const navigate = useCustomNavigate();
  // 페이지 이탈 차단 상태
  const [shouldBlock, setShouldBlock] = useState<boolean>(false);
  // 임시저장 서비스
  const tempSave = useTempSave(msgService);
  const saveTempData = (additional: any) => {
    tempSave.set({
      eventApplyPlatformId: 0,
      eventHost: '',
      isGuidelineChecked: false,
      eventNm: '',
      eventApplyUrl: '',
      eventApplyTypeId: 0,
      eventDtRange: {
        eventStartDt: '',
        eventEndDt: '',
      },
      keywordList: [],
      eventContent: '',
      step: undefined,
      ...additional,
    });
  };
  // 모달 훅
  const modal = useDetailFormModal(msgService);
  // squeeze-page
  const squeezePage = (payload: { startUri: string; endUri?: string }) => {
    msgService.postMessage({ type: 'squeeze-page', payload });
  };
  // 모달 데이터
  const modalData: {
    title: Modal.DescriptionType[];
    description: Modal.DescriptionType[];
    cancelButton: Modal.ModalBtn;
    okButton: Modal.ModalBtn;
  } = {
    title: isNew
      ? [{ content: '잠깐만요! 입력 중인 내용이 있어요' }]
      : [{ content: '이벤트 수정을 그만할까요?' }],
    description: isNew
      ? [
          {
            content:
              '지금 나가면 이벤트 등록이 중단되고,\n다른 사람이 먼저 등록할 수 있어요.\n정말 나가시겠어요?',
          },
          {
            content: '*입력 내용은 자동 임시저장됩니다.',
            highlightWord: '자동 임시저장',
            highlightColor: eventUColor.red50,
            color: eventUColor.red50,
          },
        ]
      : [{ content: '변경된 내용은 저장되지 않아요' }],
    cancelButton: isNew
      ? { title: '머무르기', btnType: 'primaryOutline' }
      : { title: '계속 수정하기', btnType: 'primaryOutline' },
    okButton: isNew
      ? { title: '나가기', btnType: 'primaryFilled' }
      : { title: '그만하기', btnType: 'primaryFilled' },
  };

  // visiblity change hook
  useVisibilityChange({
    onVisible: () => {
      // 다음 페이지에서 저장한 값들을 불러옴
      console.debug('visible', getInitialValues());
      setInitValues(getInitialValues());
    },
  });

  return {
    msgService,
    initValues,
    type,
    isNew,
    navigate,
    eventId,
    openToSnackbar,
    shouldBlock,
    setShouldBlock,
    tempSave,
    saveTempData,
    setEventWriteData,
    removeEventWriteData,
    modal,
    modalData,
    viewState,
    setEventWriteViewState,
    removeEventWriteViewState,
    squeezePage,
    detailFormDefaultValues,
    UPLOAD,
    getInitialValues,
  };
};

export const useEntry = () => {
  const {
    msgService,
    navigate,
    tempSave,
    setEventWriteData,
    setEventWriteViewState,
    removeEventWriteData,
    removeEventWriteViewState,
  } = useEventWrite();
  const { applyPlatforms } = eventStore();
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const { openConfirmTempSave } = useEventModal(msgService);

  const handleNextPage = () => {
    removeEventWriteData();
    removeEventWriteViewState();
    tempSave.clear();
    navigate('/event/write/platform');
  };
  const handleEventWriteBtnClick = async () => {
    try {
      localStorage.removeItem('temp-save-flag');
      const tempSaveData = await tempSave.get();
      console.log('tempSaveData : ', tempSaveData);

      if (tempSaveData) {
        const eventApplyPlatform = applyPlatforms.find(
          platform => platform.value === Number(tempSaveData.value.eventApplyPlatformId),
        );
        if (eventApplyPlatform?.label && tempSaveData.value.eventHost) {
          const actionName = await openConfirmTempSave(
            eventApplyPlatform.label,
            tempSaveData.value.eventHost,
          );
          if (actionName === 'pressConfirm') {
            const savedData = tempSaveData.value;
            setEventWriteData(savedData);
            setEventWriteViewState(savedData.step);
            navigate(`/event/0/write/step1`);
          } else if (actionName === 'pressCancel') {
            handleNextPage();
          }
        } else {
          handleNextPage();
        }
      } else {
        handleNextPage();
      }
    } catch (e) {
      console.warn(e);
      handleNextPage();
    }
  };

  useCheckSession(true);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'click_regist_event_page' });
  }, [logAnalyticsEvent]);

  return {
    handleEventWriteBtnClick,
  };
};

export const usePlatform = () => {
  const { navigate, initValues, setEventWriteData } = useEventWrite();
  const { applyPlatforms } = eventStore();

  const handleClickItem = (platformId: number) => {
    const newData = {
      ...initValues,
      eventApplyPlatformId: platformId,
    };
    setEventWriteData(newData);
    navigate(`/event/write/host/${platformId}`);
  };

  return {
    applyPlatforms,
    handleClickItem,
  };
};

export const useWriteEnd = () => {
  const {
    msgService,
    navigate,
    type,
    eventId,
    modal: { openFirstEventWrite, openWeekendEventWrite },
    squeezePage,
  } = useEventWrite();
  const { nickname, setMyProfile } = memberStore();
  const writeNickname = useMemo(() => nickname || '', [nickname]);
  const checkSession = useCheckSession(true);
  const { logAnalyticsEvent } = usePostMessage(msgService);
  const handleEventConfirmBtn = async () => {
    if (type === 'first') {
      const isConfirm = await openFirstEventWrite();
      if (isConfirm) {
        navigate(`/event/${eventId}`, { replace: true });
      }
    } else if (type === 'weekend') {
      const isConfirm = await openWeekendEventWrite();
      if (isConfirm) {
        navigate(`/event/${eventId}`, { replace: true });
      }
    } else {
      navigate(`/event/${eventId}`, { replace: true });
    }
  };

  const handleSqueezePage = () => {
    squeezePage({ startUri: '/event/write/entry', endUri: `/event/0/write/step4` });
  };

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'complete_regist_event', params: { event_id: eventId } });
  }, []);

  useEffect(() => {
    if (checkSession.data?.result && nickname === '') {
      setMyProfile(checkSession.data.result);
    }
  }, [checkSession, nickname]);

  useEffect(() => {
    // 뒤로 가기 방지
    handleSqueezePage();
  }, []);

  return {
    writeNickname,
    handleEventConfirmBtn,
  };
};

export default useEventWrite;
