import baedal from 'assets/images/pages/event/img_item_baedal.png';
import bbq from 'assets/images/pages/event/img_item_bbq.png';
import br from 'assets/images/pages/event/img_item_br.png';
import cu from 'assets/images/pages/event/img_item_cu.png';
import galaxy from 'assets/images/pages/event/img_item_galaxy.png';
import gs25 from 'assets/images/pages/event/img_item_gs25.png';
import ipad from 'assets/images/pages/event/img_item_ipad.png';
import kyochon from 'assets/images/pages/event/img_item_kyochon.png';
import mega from 'assets/images/pages/event/img_item_megabox.png';
import naverpay from 'assets/images/pages/event/img_item_naverpay.png';
import olive from 'assets/images/pages/event/img_item_olive.png';
import sigsegae from 'assets/images/pages/event/img_item_sinsegae.png';
import starbucks from 'assets/images/pages/event/img_item_starbucks.png';
import React from 'react';
import { Box, BoxProps, Paper, Theme } from '@mui/material';
import { styled, keyframes } from '@mui/material';

// 키프레임 정의
const scrollLeft = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const scrollRight = keyframes`
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
`;

// 스타일 컴포넌트 정의
const MarqueeContainer = styled(Box)(({ theme }) => ({
  margin: 'auto',
  maxWidth: 430,
  overflow: 'hidden',
  paddingTop: 3,
}));

const MarqueeRow = styled(Box)({
  width: '100%',
  display: 'flex',
  marginBottom: 10,
  // '&:hover > div': {
  //   animationPlayState: 'paused', // 마우스 올리면 멈춤
  // },
});

// ScrollContainer가 받을 Props 타입을 정의합니다.
interface ScrollContainerProps extends BoxProps {
  // BoxProps를 확장하여 Box의 기본 props도 포함
  animationDirection: 'left' | 'right'; // 'left' 또는 'right'만 허용
  animationDuration?: string; // 선택적 prop으로 변경 (기본값 사용)
  theme?: Theme; // theme 객체 타입 명시 (styled 함수가 주입)
}

// styled 함수에 제네릭으로 Props 타입(<ScrollContainerProps>)을 전달합니다.
const ScrollContainer = styled(Box, {
  shouldForwardProp: prop => prop !== 'animationDirection' && prop !== 'animationDuration',
})<ScrollContainerProps>(({ theme, animationDirection, animationDuration = '20s' }) => ({
  display: 'flex',
  width: 'fit-content', // 내용물 크기에 맞게 너비 조절
  willChange: 'transform',
  animation: `${animationDirection === 'left' ? scrollLeft : scrollRight} ${animationDuration} linear infinite`,
  // 오른쪽으로 가는 애니메이션은 초기 위치 설정
  ...(animationDirection === 'right' && {
    transform: 'translateX(-50%)',
  }),
}));

const MarqueeItem = styled(Paper)(({ theme }) => ({
  flexShrink: 0,
  width: '100px', // 아이템 너비
  height: '100px', // 아이템 높이
  margin: theme.spacing(0, 1.25), // 좌우 간격 (MUI spacing unit 사용)
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 20,
  boxShadow: '0 0 4px 0 rgba(0, 0, 0, 0.1)',
  overflow: 'hidden',
  img: {
    maxWidth: '100%',
    maxHeight: '100%',
    objectFit: 'contain',
  },
}));

// Marquee 컴포넌트
const Marquee = ({ topItems = [], bottomItems = [], animationDuration = '30s' }) => {
  // 아이템 배열이 비어있으면 렌더링하지 않거나 빈 상태 표시
  if (topItems.length === 0 && bottomItems.length === 0) {
    return null; // 또는 <p>아이템 없음</p> 등
  }

  // 아이템 복제 함수
  const renderItems = (items: { alt?: string; src?: string }[]) => {
    const duplicatedItems = [...items, ...items]; // 루프를 위해 아이템 복제
    return duplicatedItems.map((item, index) => (
      // 고유한 key 필요: 복제된 요소는 다른 key를 갖도록 index와 item id 조합 등 사용 권장
      // 예시에서는 간단히 index 사용 (item에 고유 id가 있다면 더 좋음)
      <MarqueeItem key={`${item.alt}-${index}`} elevation={2}>
        <img src={item.src} alt={item.alt} />
      </MarqueeItem>
    ));
  };

  return (
    <MarqueeContainer>
      {/* 윗줄: 오른쪽 -> 왼쪽 */}
      {topItems.length > 0 && (
        <MarqueeRow>
          <ScrollContainer animationDirection="left" animationDuration={animationDuration}>
            {renderItems(topItems)}
          </ScrollContainer>
        </MarqueeRow>
      )}

      {/* 아랫줄: 왼쪽 -> 오른쪽 */}
      {bottomItems.length > 0 && (
        <MarqueeRow>
          <ScrollContainer animationDirection="right" animationDuration={animationDuration}>
            {renderItems(bottomItems)}
          </ScrollContainer>
        </MarqueeRow>
      )}
    </MarqueeContainer>
  );
};

const PrizeSlide = () => {
  // 이미지 경로 설정 (public 폴더 기준 또는 import)
  const topRowData = [
    { src: naverpay, alt: '네이버페이' },
    { src: starbucks, alt: '스타벅스' },
    { src: baedal, alt: '배달의민족' },
    { src: ipad, alt: '아이패드' },
    { src: gs25, alt: 'gs25' },
    { src: cu, alt: 'cu' },
    { src: mega, alt: '메가커피' },
    { src: sigsegae, alt: '신세계상품권' },
    { src: galaxy, alt: '갤럭시' },
    { src: br, alt: '배스킨라빈스' },
    { src: bbq, alt: 'bbq' },
    { src: olive, alt: '올리브영' },
    { src: kyochon, alt: '교촌치킨' },
  ];

  return (
    <>
      <Marquee topItems={topRowData} bottomItems={topRowData} />
      {/*<PrizeItem img={baedal} />*/}
    </>
  );
};

export default PrizeSlide;
