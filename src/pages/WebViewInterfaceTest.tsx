import { EventUBtn } from 'components';
import { useModal, useReceiveMessage } from 'hooks';
import { useState } from 'react';
import { PostMessageService } from 'services';

const WebViewInterfaceTest = () => {
  const instance = new PostMessageService();
  const { alert, select } = useModal(instance);
  const [promiseData, setPromiseData] = useState('');
  const handleClick = async () => {
    const result = await alert({
      title: 'alert modal',
      description: [{ content: 'alert modal description' }],
      btns: [
        { title: '확인 모달 버튼', btnType: 'primaryFilled' },
        { title: '취소', btnType: 'primaryOutline' },
      ],
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const handleSelectBottomSheet = async () => {
    const result = await select({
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
      ],
    });
    setPromiseData(result.payload.selectedOption ?? 'none');
  };
  const { isReceived, data } = useReceiveMessage(instance);
  return (
    <div>
      {instance.isWebView && <li>웹뷰 환경</li>}
      <EventUBtn buttontype="primaryFilled" onClick={handleClick}>
        alert modal open
      </EventUBtn>
      <EventUBtn buttontype="primaryOutline" onClick={handleSelectBottomSheet}>
        select modal open
      </EventUBtn>
      <p>eventReceived : {isReceived ? 'received' : 'not receive'}</p>
      <p>data: {data}</p>
      <p>result: {promiseData}</p>
    </div>
  );
};
export default WebViewInterfaceTest;
