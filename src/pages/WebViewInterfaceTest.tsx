import { EventUBtn } from 'components';
import { eventUColor } from 'constants/colors';
import { useModal, usePostMessage } from 'hooks';
import { useState } from 'react';
import { PostMessageService } from 'services';
import { dateTimeUtils } from 'utils';

const WebViewInterfaceTest = () => {
  const instance = new PostMessageService();
  const { modal, route, imgCrop, storage, loading, externalBrowser } = usePostMessage(instance);
  const { openLuckPrize, openDatePicker, openSelect } = useModal(instance);
  const [promiseData, setPromiseData] = useState('');
  const [selectedOption, setSelectedOption] = useState('선택2');
  const handleClick = async () => {
    const result = await modal({
      modalType: 'alert',
      description: [{ content: 'alert modal description', color: eventUColor.red50 }],
      btns: [{ title: '확인 모달 버튼', btnType: 'primaryFilled' }],
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const handleSelectBottomSheet = async () => {
    const result = await openSelect({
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
      selectedOption: selectedOption,
    });
    console.log(result);
    setPromiseData(result ?? '');
    setSelectedOption(result ?? '');
  };
  const handleConfirm = async () => {
    const result = await modal({
      modalType: 'confirm',
      title: [{ content: 'confirm modal title' }],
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
      title: [{ content: 'event modal title' }],
      description: [
        { content: 'event modal description1' },
        { content: 'event modal description2' },
        { content: 'event modal description3' },
      ],
      url: 'https://naver.com',
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const handleExit = async () => {
    const result = await modal({
      modalType: 'exit',
      title: [{ content: 'exit modal title' }],
      description: [{ content: 'exit modal description' }],
      btns: [
        { title: '취소', btnType: 'primaryOutline' },
        { title: '종료', btnType: 'primaryFilled' },
      ],
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const handleNotification = async () => {
    const result = await modal({
      modalType: 'notification',
      title: [{ content: '잠깐! 이벤트를 놓칠 수 있어요' }, { content: ' 알림을 켜주세요' }],
      description: [
        { content: '내가 원하는 경품의 이벤트 소식', color: eventUColor.brand50 },
        {
          content: '과 ',
        },
        { content: '당첨자 발표', color: eventUColor.brand50 },
        { content: ' 등 서비스 이용에 필요한 알림을 푸시로 알려드려요!' },
      ],
      mainImg: 'https://via.placeholder.com/150',
      btns: [
        { title: '알림받기', btnType: 'primaryFilled' },
        { title: '다음에 할게요', btnType: 'secondaryFilled' },
      ],
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const handleBannerBottomSheet = async () => {
    const result = await modal({
      modalType: 'advertise',
      bannerList: [
        {
          bannerType: 'homeFrontPopup',
          bannerId: 1,
          imgUrl: 'https://images.eventu.co.kr/01.png',
          linkUrl: '/',
        },
      ],
      btns: [
        { title: '오늘하루 보지 않기', btnType: 'secondaryFilled' },
        { title: '닫기', btnType: 'secondaryOutlineBlack90' },
      ],
    });
    setPromiseData(result.payload.value ?? 'none');
  };
  const handleLuckPrize = async () => {
    const result = await openLuckPrize({
      title: [{ content: '행운경품 응모 모달' }],
      luckyPrize: {
        havePoint: 10000,
        usePoint: 1000,
        pointPerUnit: 500,
        enableNumberOfApply: 50,
        numberOfApply: 2,
        numberOfApplied: 2,
      },
    });
    if (result) setPromiseData(JSON.stringify(result));
  };
  const handleDatePicker = async () => {
    const result = await openDatePicker({
      value: dateTimeUtils.today().format('YYYY-MM-DD'),
      btns: [
        { title: '취소', btnType: 'primaryOutline' },
        { title: '확인', btnType: 'primaryFilled' },
      ],
    });
    if (result) setPromiseData(JSON.stringify(result));
  };
  const handlePoint = async () => {
    const result = await modal({
      modalType: 'point',
      title: [{ content: '행운경품 당첨!' }],
      description: [{ content: '+5P' }, { content: '적립!' }, { content: 'coin1' }],
      btns: [{ title: '확인', btnType: 'primaryFilled' }],
    });
    if (result) setPromiseData(JSON.stringify(result));
  };
  const handleRoute = (path: string) => {
    route({
      isHeader: true,
      isBottomTab: true,
      eventType: 'push',
      direction: 'left',
      path,
      leftBtn: { type: 'notification' },
      rightBtn: { type: 'search' },
    });
  };
  const handleImageCrop = async () => {
    const result = await imgCrop({ width: 100, height: 100, cropping: true, includeBase64: true });
    console.log(result);
  };
  const setItem = async () => {
    const result = await storage({
      type: 'set',
      data: { key: 'user', value: 'user info test, token' },
    });
    console.log('set', result);
  };
  const getItem = async () => {
    const result = await storage({ type: 'get', data: { key: 'user' } });
    console.log('get', result);
  };
  const removeItem = async () => {
    const result = await storage({ type: 'remove', data: { key: 'user' } });
    console.log('remove', result);
  };
  const clearItem = async () => {
    const result = await storage({ type: 'clear', data: {} });
    console.log('clear', result);
  };
  const loadingTest = () => {
    loading('show');
    setTimeout(() => loading('hide'), 3000);
  };
  const openExternalBrowser = async () => {
    const result = await externalBrowser('https://naver.com');
    console.log('externalBrowser', result);
  };
  return (
    <div>
      {instance.isWebView && <span>웹뷰 환경</span>}
      {instance.platform && <span>platform{JSON.stringify(instance.platform)}</span>}
      <ul>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={openExternalBrowser}>
            외부 브라우저 열기
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryFilled" onClick={loadingTest}>
            로딩 테스트
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={setItem}>
            set
          </EventUBtn>
          <EventUBtn buttontype="primaryOutline" onClick={getItem}>
            get
          </EventUBtn>
          <EventUBtn buttontype="primaryOutline" onClick={removeItem}>
            remove
          </EventUBtn>
          <EventUBtn buttontype="primaryOutline" onClick={clearItem}>
            clear
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={handleImageCrop}>
            imgCrop
          </EventUBtn>
        </li>

        <li>
          <EventUBtn buttontype="primaryOutline" onClick={() => handleRoute('/')}>
            routing home
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={() => handleRoute('/interface-test')}>
            interface
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={() => handleRoute('/test')}>
            add screen
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={() => handleRoute('/')}>
            routing home
          </EventUBtn>
        </li>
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
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={handleNotification}>
            notification modal open
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryFilled" onClick={handleBannerBottomSheet}>
            banner modal open
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={handleLuckPrize}>
            luckyPrize modal open
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryFilled" onClick={handleDatePicker}>
            datePicker modal open
          </EventUBtn>
        </li>
        <li>
          <EventUBtn buttontype="primaryOutline" onClick={handlePoint}>
            point modal open
          </EventUBtn>
        </li>
      </ul>

      <p>result: {promiseData}</p>
      <p>test 🎉</p>
    </div>
  );
};
export default WebViewInterfaceTest;
