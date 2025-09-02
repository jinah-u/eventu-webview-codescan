import * as S from './index.style';
import guideImage from 'assets/images/pages/guide/adidSetting/guide_for_adid_setting.jpg';

const AdidSettingGuidePage = () => {
  return (
    <S.Container>
      <S.Image src={guideImage} alt="광고ID 세팅 가이드 이미지" />
    </S.Container>
  );
};

export default AdidSettingGuidePage;
