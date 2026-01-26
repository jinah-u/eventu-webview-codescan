import { EventUTypography } from 'components';
import { FlipCardProps } from './type';
import hiddenCardCoinOffImg from 'assets/images/card/hidden_card_coin_off.png';
import hiddenCardCoinOn from 'assets/images/card/hidden_card_coin_on.png';
import './flipCard.css';
import { useEffect, useState } from 'react';

const FlipCard = ({ point = 3, maxPoint = 1000, isGavePoint = false }: FlipCardProps) => {
  const [delayedIsGavePoint, setDelayedIsGavePoint] = useState(isGavePoint);
  const isFlippedClass = isGavePoint ? 'is-flipped' : '';
  const isNotFlippedClass = isGavePoint ? '' : 'is-not-flipped';

  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedIsGavePoint(isGavePoint);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isGavePoint]);

  return (
    <div className="card-wrapper">
      <div className={`opacity-animation ${isFlippedClass} ${isNotFlippedClass}`}>
        <div className="card-title-container">
          <EventUTypography
            colorKey={'white'}
            typographyKey={'heading2B'}
            style={{ textAlign: 'center' }}>
            <div className="hidden-card-title">
              {!delayedIsGavePoint ? '히든카드 등장!' : '포인트 획득!'}
            </div>
          </EventUTypography>
        </div>
        <div className={`card-container ${isFlippedClass}`}>
          <div className={`flip-card-inner ${isFlippedClass}`}>
            <div className={`card-face card-front ${isFlippedClass} ${isNotFlippedClass}`}>
              <img
                src={hiddenCardCoinOffImg}
                className={'hidden-card-icon'}
                alt={'hidden-card-coin-off'}
              />
              <div className={'hidden-card-content'}>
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
              <div className={'hidden-card-point-label'}>포인트</div>
              <img
                src={hiddenCardCoinOn}
                className={'hidden-card-icon-on'}
                alt={'hidden-card-icon-on'}
              />
              <div className={'hidden-card-content-on'}>
                <span className={'hidden-card-point-num'}>{point.toLocaleString()}</span>
                <span className={'hidden-card-point-unit'}>P</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FlipCard;
