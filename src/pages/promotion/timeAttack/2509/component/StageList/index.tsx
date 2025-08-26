import * as S from './index.style';
import btnChallengeSrc from 'assets/images/pages/promotion/timeAttack/btn_challenge.png';
import btnFinishSrc from 'assets/images/pages/promotion/timeAttack/btn_finish.png';
import stage1Src from 'assets/images/pages/promotion/timeAttack/ic_stage1.png';
import stage2Src from 'assets/images/pages/promotion/timeAttack/ic_stage2.png';
import stage3Src from 'assets/images/pages/promotion/timeAttack/ic_stage3.png';
import stage4Src from 'assets/images/pages/promotion/timeAttack/ic_stage4.png';
import { useCustomNavigate } from 'hooks/useCustomNavigate';
import { TIME_CAPSULE_EVENT_ID, WEEKLY_RELAY_EVENT_ID } from '../../constant';
import useWindowOpenNavigate from 'hooks/useWindowOpenNavigate.hook';

interface Props {
  isChallengePeriod: boolean;
}

interface StageItem {
  background: string;
  linkUrl: string;
  title: string;
  subTitle: string;
  iconSrc: string;
  titleColor?: string;
  open?: boolean;
}

const STAGES: StageItem[] = [
  {
    background: 'linear-gradient(180deg, #001439 0%, #011945 100%)',
    linkUrl: '/benefit/drawing',
    title: '데일리 타임어택',
    subTitle: '매일 당첨되는 행운경품',
    iconSrc: stage1Src,
    open: true,
  },
  {
    background: '#011A43',
    linkUrl: `/event/${WEEKLY_RELAY_EVENT_ID}`,
    title: '위클리 릴레이어택',
    subTitle: '매주 접속만 해도 경품이?!',
    iconSrc: stage2Src,
  },
  {
    background: '#011A43',
    linkUrl: '/benefit/drawing',
    title: '게릴라 타임어택',
    subTitle: '알림 필수! 초특가 행운경품',
    iconSrc: stage3Src,
    open: true,
  },
  {
    background: 'linear-gradient(180deg, #011A43 0%, #010F36 100%)',
    linkUrl: `/event/${TIME_CAPSULE_EVENT_ID}`,
    title: '타임캡슐 100',
    subTitle: '100일 뒤 1,000P 받기',
    iconSrc: stage4Src,
    titleColor: '#FDF900',
  },
];

const StageList = ({ isChallengePeriod }: Props) => {
  const navigate = useCustomNavigate();
  const { openNavigate } = useWindowOpenNavigate();

  const handleClick = (url: string, open: boolean) => {
    if (!isChallengePeriod) return;
    open ? openNavigate(url) : navigate(url);
  };

  return (
    <>
      {STAGES.map((item, index) => (
        <S.Container background={item.background} key={`stage-${index}`}>
          <S.Icon src={item.iconSrc} />
          <S.LabelWrapper>
            <S.TitleLabel color={item?.titleColor}>{item.title}</S.TitleLabel>
            <S.SubTitleLabel>{item.subTitle}</S.SubTitleLabel>
          </S.LabelWrapper>
          <S.Button
            isChallengePeriod={isChallengePeriod}
            src={isChallengePeriod ? btnChallengeSrc : btnFinishSrc}
            onClick={() => handleClick(item.linkUrl, item.open ?? false)}
          />
        </S.Container>
      ))}
    </>
  );
};

export default StageList;
