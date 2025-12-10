import { EventUTypography } from 'components';
import { FlipCardProps } from './type';
import { SvgCoin1, SvgQIcon } from './flipCard.style';
import './flipCard.css';

const FlipCard = ({ point = 3, maxPoint = 1000, isGavePoint = false }: FlipCardProps) => {
  const isFlippedClass = isGavePoint ? 'is-flipped' : '';
  const isNotFlippedClass = isGavePoint ? '' : 'is-not-flipped';

  return (
    <div className="card-wrapper">
      <div className={`opacity-animation ${isFlippedClass} ${isNotFlippedClass}`}>
        <div className="card-title-container">
          <EventUTypography
            colorKey={!isGavePoint ? 'white' : 'black100'}
            typographyKey={'heading2B'}
            style={{ textAlign: 'center' }}>
            히든카드 등장!
          </EventUTypography>
        </div>
        <div className={`card-container ${isFlippedClass}`}>
          <div className={`flip-card-inner ${isFlippedClass}`}>
            <div className={`card-face card-front ${isFlippedClass} ${isNotFlippedClass}`}>
              <SvgQIcon style={{ paddingTop: 30 }} />
              <div
                style={{
                  color: '#FFF',
                  textAlign: 'center',
                  fontFamily: 'Noto Sans KR',
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: -0.28,
                  paddingTop: 44,
                  paddingBottom: 20,
                }}>
                광고 시청 후
                <br />
                <span
                  style={{
                    color: '#e8fb03',
                    fontWeight: 'bold',
                  }}>
                  최대 {maxPoint.toLocaleString()}P
                </span>
                를 받아요!
              </div>
            </div>
            <div className={'card-face card-back'}>
              <div
                style={{
                  background: '#4311b4',
                  borderRadius: 100,
                  padding: '3px 15px',
                  alignItems: 'center',
                  gap: 10,
                  color: '#fff',
                  fontFamily: 'Noto Sans KR',
                  fontSize: 13,
                  fontWeight: 500,
                  letterSpacing: -0.78,
                  marginBottom: 41,
                }}>
                포인트
              </div>
              <SvgCoin1 />
              <div style={{ marginTop: 30, marginBottom: 32 }}>
                <span
                  style={{
                    color: '#000',
                    fontFamily: 'Roboto',
                    fontSize: 46,
                    fontWeight: 700,
                  }}>
                  {point.toLocaleString()}
                </span>
                <span
                  style={{
                    color: '#000',
                    fontFamily: 'Roboto',
                    fontSize: 28,
                    fontWeight: 700,
                  }}>
                  P
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FlipCard;
