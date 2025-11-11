import { useEffect, useState } from 'react';
import { styled } from '@mui/material';
import { eventUColor } from 'constants/colors';
import Toggle from '../../../../components/toggle/Toggle';
import { useGetMemberPushSetting } from 'queries/useMemberQuery';
import dayjs from 'dayjs';
import { snackbarStore } from 'stores';
import { PostMessageService } from 'services';
import { usePostMessage } from 'hooks';
import { useDebouncedCallback } from 'use-debounce';

const Container = styled('div')`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  background-color: ${eventUColor.black2};
  height: 100vh;
`;

const ContainerWrapper = styled('div')`
  width: 100%;
  max-width: 430px;
  padding: 20px;
  overflow-y: auto;
`;

const PushSettingItem = styled('div')`
  padding: 20px;
  border-radius: 16px;
  background-color: ${eventUColor.white};
  margin-bottom: 20px;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.1);
  min-width: 320px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const MainRecord = styled('div')`
  background: ${eventUColor.white};
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 280px;
  width: 100%;
  justify-content: center;
  align-items: flex-start;
`;

const Record = styled('div')`
  display: flex;
  flex-direction: row;
  border-radius: 20px;
`;

const Item = styled('div')`
  flex: 1;
  display: flex;
  flex-direction: row;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const GuideItem = styled('div')`
  flex: 1;
  display: flex;
  flex-direction: column;
  row-gap: 17px;
  // padding-right: 16px;
`;

const ToggleWrapper = styled('div')`
  display: flex;
  flex-direction: row;
  align-items: center;
`;

const Title = styled('span')`
  display: inline-block;
  color: ${eventUColor.black90};
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 16px;
  font-style: normal;
  font-weight: 500;
  line-height: 24px;
  margin: 0;
`;

const Description = styled('span')`
  display: inline-block;
  color: ${eventUColor.black50};
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 24px;
  width: 228px;
  margin: 0;
`;

const Guide = styled('span')`
  display: inline-block;
  color: ${eventUColor.black50};
  font-family: 'Noto Sans KR', sans-serif;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  margin: 0;
`;

const NotificationPage = () => {
  const { data, isSuccess } = useGetMemberPushSetting();

  const [settings, setSettings] = useState<Record<string, boolean>>({});
  const { openToSnackbar } = snackbarStore();

  const postMessageService = new PostMessageService();
  const postMessage = usePostMessage(postMessageService);

  useEffect(() => {
    if (isSuccess && data?.result.list) {
      const initial: Record<string, boolean> = {};
      data.result.list.forEach(item => {
        initial[item.notificationTypeCd] = item.settingYn === 'Y';
      });
      setSettings(initial);
    }
  }, [isSuccess, data]);

  const debounceUpdatePush = useDebouncedCallback(async (code: string, value: boolean) => {
    await postMessage.updateMarketingPush(value ? 'Y' : 'N');
    const updateDtm = dayjs().format('YYYY-MM-DD');
    const agreeMsg = value ? '처리' : '거부';
    openToSnackbar(`[이벤트U] ${updateDtm} \n마케팅 정보 수신 동의가 ${agreeMsg}되었습니다.`);
  }, 500);

  const handleChange = async (code: string, value: boolean) => {
    setSettings(prev => ({ ...prev, [code]: value }));
    debounceUpdatePush(code, value);
  };

  // 화면에 렌더링할 알림 항목 목록
  const notificationItems: {
    code: string;
    title: string;
    description: string;
  }[] = [
    {
      code: '108001',
      title: '마케팅 정보 수신 동의 (선택)',
      description: '신규/관심 이벤트 및 혜택 관련 앱 알림을 받아 보실 수 있어요',
    },
  ];

  return (
    <Container>
      <ContainerWrapper>
        <PushSettingItem>
          {notificationItems.map(({ code, title, description }) => (
            <MainRecord key={code}>
              <Item>
                <Title>{title}</Title>
                <ToggleWrapper>
                  <Toggle value={settings[code] || false} onChange={v => handleChange(code, v)} />
                </ToggleWrapper>
              </Item>
              <Description>{description}</Description>
            </MainRecord>
          ))}
        </PushSettingItem>
        <Record>
          <GuideItem>
            <Guide>· 선택 항목에 동의하지 않아도 서비스를 이용할 수 있어요.</Guide>
            <Guide>· 수신을 거부하면 이벤트 및 프로모션 안내 알림을 받을 수 없어요.</Guide>
          </GuideItem>
        </Record>
      </ContainerWrapper>
    </Container>
  );
};

export default NotificationPage;
