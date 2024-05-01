import { EventUBtn } from 'components';
import { eventUColor } from 'constants/colors';
import { usePostMessage, useReceiveMessage } from 'hooks';
import { useState } from 'react';
import { PostMessageService } from 'services';

const WebViewInterfaceTest = () => {
  const instance = new PostMessageService();
  const { modal } = usePostMessage(instance);
  const [promiseData, setPromiseData] = useState('');
  const [selectedOption, setSelectedOption] = useState('선택2');
  const handleClick = async () => {
    const result = await modal({
      modalType: 'alert',
      description: [{ content: 'alert modal description', color: eventUColor.red50 }],
      btns: [
        { title: '확인 모달 버튼', btnType: 'primaryFilled' },
        { title: '취소', btnType: 'primaryOutline' },
      ],
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const handleSelectBottomSheet = async () => {
    const result = await modal({
      modalType: 'select',
      selectOptions: [
        '선택1',
        '선택2',
        '선택3',
        '선택4',
        '선택5',
        '선택6',
        '선택7',
        '선택8',
        '선택9',
        '선택10',
        // '선택11',
        // '선택12',
        // '선택13',
        // '선택14',
        // '선택15',
      ],
      selectedOption: selectedOption,
    });
    setPromiseData(result.payload.selectedOption ?? '');
    setSelectedOption(result.payload.selectedOption ?? '');
  };
  const handleConfirm = async () => {
    const result = await modal({
      modalType: 'confirm',
      title: 'confirm modal',
      description: [{ content: 'confirm modal description' }],
      btns: [
        { title: '취소', btnType: 'primaryOutline' },
        { title: '확인 모달 버튼', btnType: 'primaryFilled' },
      ],
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const handleEvent = async () => {
    const result = await modal({
      modalType: 'event',
      title: 'event modal',
      description: [
        { content: 'event modal description1' },
        { content: 'event modal description2' },
        { content: 'event modal description3' },
      ],
      url: 'slack://open?team=123456789',
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const handleExit = async () => {
    const result = await modal({
      modalType: 'exit',
      title: 'exit modal',
      description: [{ content: 'exit modal description' }],
      btns: [
        { title: '취소', btnType: 'primaryOutline' },
        { title: '종료', btnType: 'primaryFilled' },
      ],
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const { isReceived, data } = useReceiveMessage(instance);
  return (
    <div>
      {instance.isWebView && <li>웹뷰 환경</li>}
      <ul>
        <li>
          <EventUBtn buttontype="primaryFilled" onClick={handleClick}>
            alert modal open
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={handleConfirm}>
            confirm modal
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={handleSelectBottomSheet}>
            select modal open
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={handleEvent}>
            event modal open
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryFilled" onClick={handleExit}>
            exit modal open
          </EventUBtn>
        </li>
      </ul>
      <p>eventReceived : {isReceived ? 'received' : 'not receive'}</p>
      <p>data: {data}</p>
      <p>result: {promiseData}</p>
    </div>
  );
};
export default WebViewInterfaceTest;
