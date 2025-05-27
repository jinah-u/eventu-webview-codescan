import { PostMessageService } from 'services';
import * as S from './index.style';
import guideImage from 'assets/images/pages/guide/adidSetting/guide_for_adid_setting.jpg';
import { usePostMessage } from 'hooks';
import { useEffect } from 'react';

const AdidSettingGuidePage = () => {
  const msgService = new PostMessageService();
  const { logAnalyticsEvent } = usePostMessage(msgService);

  useEffect(() => {
    logAnalyticsEvent({ eventName: 'offerwall_view_adid_guide' });
  }, []);

  return (
    <S.Container>
      <S.Image src={guideImage} alt="광고ID 세팅 가이드 이미지" />
    </S.Container>
  );
};

export default AdidSettingGuidePage;
