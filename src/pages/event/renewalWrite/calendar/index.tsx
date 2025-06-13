import React, { useState, useEffect, useRef, useCallback } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/ko';
import weekday from 'dayjs/plugin/weekday';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isToday from 'dayjs/plugin/isToday';
import isBetween from 'dayjs/plugin/isBetween';
import { FixedBottomContainer } from '../../../../components/containers/FixedContainer';
import { EventUBtn, EventUTypography } from '../../../../components';
import { useSearchParams } from 'react-router-dom';
import { styled, alpha } from '@mui/material/styles';
import { useCustomNavigate } from '../../../../hooks/useCustomNavigate';

// dayjs 플러그인 등록
dayjs.extend(weekday);
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);
dayjs.extend(isToday);
dayjs.extend(isBetween);

// 한국어 로케일 설정
dayjs.locale('ko');

// WebView 렌더링 이슈 해결을 위한 유틸리티 함수
const forceRepaint = () => {
  if (typeof window !== 'undefined') {
    // 강제 리페인트를 위한 DOM 조작
    const body = document.body;
    const originalTransform = body.style.transform;
    body.style.transform = 'translateZ(0)';
    // 다음 프레임에서 원래 상태로 복원
    requestAnimationFrame(() => {
      body.style.transform = originalTransform;
    });
  }
};

// Intersection Observer를 사용한 강제 리렌더링 훅
const useVisibilityForceRender = (ref: React.RefObject<HTMLElement>) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // 뷰포트에 들어올 때 강제 리페인트
            setTimeout(() => {
              const target = entry.target as HTMLElement;
              if (target && target.style) {
                const originalOpacity = target.style.opacity;
                target.style.opacity = '0.99';
                requestAnimationFrame(() => {
                  target.style.opacity = originalOpacity || '1';
                });
              }
            }, 10);
          } else {
            setIsVisible(false);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
      },
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [ref]);

  return isVisible;
};

// MutationObserver를 사용한 텍스트 노드 복구
const useMutationObserver = (ref: React.RefObject<HTMLElement>) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (mutation.type === 'childList') {
          // 텍스트 노드가 제거되었는지 확인
          mutation.removedNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE && node.textContent) {
              // 텍스트 노드가 제거된 경우, 부모 요소를 찾아서 복구
              const parentElement = mutation.target as HTMLElement;
              if (parentElement && parentElement.children.length === 0) {
                // 부모 요소에 자식이 없으면 텍스트 복구
                const textContent = node.textContent;
                if (textContent && /^\d+$/.test(textContent.trim())) {
                  parentElement.textContent = textContent;
                  // 강제 리렌더링
                  parentElement.style.opacity = '0.99';
                  requestAnimationFrame(() => {
                    parentElement.style.opacity = '1';
                  });
                }
              }
            }
          });
        }
      });

      // 추가: 빈 텍스트 요소 감지 및 복구
      const dayTextElements = element.querySelectorAll('[data-date]');
      dayTextElements.forEach(dayElement => {
        const htmlElement = dayElement as HTMLElement;
        if (htmlElement.textContent === '' || htmlElement.textContent === null) {
          const dateValue = htmlElement.getAttribute('data-date');
          if (dateValue) {
            htmlElement.textContent = dateValue;
            // 강제 리렌더링
            htmlElement.style.opacity = '0.99';
            requestAnimationFrame(() => {
              htmlElement.style.opacity = '1';
            });
          }
        }
      });
    });

    observer.observe(element, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    // 주기적으로 빈 텍스트 요소 체크
    const intervalCheck = setInterval(() => {
      const dayTextElements = element.querySelectorAll('[data-date]');
      dayTextElements.forEach(dayElement => {
        const htmlElement = dayElement as HTMLElement;
        if (!htmlElement.textContent || htmlElement.textContent.trim() === '') {
          const dateValue = htmlElement.getAttribute('data-date');
          if (dateValue) {
            htmlElement.textContent = dateValue;
          }
        }
      });
    }, 1000); // 1초마다 체크

    return () => {
      observer.disconnect();
      clearInterval(intervalCheck);
    };
  }, [ref]);
};

// --- 인터페이스 정의 ---
// WeekRowProps 인터페이스 정의를 WeekRow 컴포넌트 정의 앞으로 이동
interface WeekRowProps {
  week: Array<Dayjs | null>;
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
  theme?: any; // styled 컴포넌트에서 테마 사용 위해 추가 (선택적)
}

interface DayCellProps {
  isSelected?: boolean;
  isRangeStart?: boolean;
  isRangeEnd?: boolean;
  isInRange?: boolean;
  isRangePicker: boolean;
  isDisabled?: boolean;
}

interface WeekdayHeaderProps {
  // style prop은 styled-components에서 직접 처리하므로 제거 가능
}

interface MonthCalendarProps {
  currentMonth: Dayjs;
  selectedDate?: Dayjs | null;
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
  isRangePicker: boolean;
  onSelectDate: (date: Dayjs) => void;
  minDate?: Dayjs | null;
}

interface SingleDatePickerProps {
  initialDate?: Dayjs | null;
  initialEndDate?: Dayjs | null;
}

interface RangeDatePickerProps {
  initialStartDate?: Dayjs | null;
  initialEndDate?: Dayjs | null;
}

// --- Styled Components 정의 ---
// 전체 컨테이너
const AppContainer = styled('div')`
  width: 100%;
  height: 100vh;
  max-width: 430px; /* 예시 너비 */
  margin: 0 auto;
  // border: 1px solid #e0e0e0;
  // border-radius: 8px;
  overflow: hidden;
  font-family: sans-serif;

  /* WebView 전체 최적화 */
  * {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  /* 텍스트 요소 강제 렌더링 */
  span,
  div {
    transform: translateZ(0);
    backface-visibility: hidden;
  }

  /* 날짜 텍스트 특별 처리 */
  [data-date] {
    will-change: contents;
    contain: layout style;
  }
`;

// 캘린더 공통 구조
const CalendarContainer = styled('div')`
  display: flex;
  flex-direction: column;
  height: 100vh;
  //height: calc(100vh - 111px);
`;

const CalendarScroll = styled('div')`
  //flex-grow: 1;
  height: calc(100vh - 145px);
  overflow-y: auto;
  /* WebView 스크롤 최적화 */
  -webkit-overflow-scrolling: touch;
  transform: translateZ(0);
  backface-visibility: hidden;
  will-change: scroll-position;
`;

// WeekdayHeader 관련
const StyledWeekdayHeader = styled('div')`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  background-color: #ffffff;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.08); /* y-offset과 blur 조절, 투명도 약간 조절 */
  /* Sticky 스타일 */
  position: sticky;
  top: 0;
  z-index: 1;
`;

interface WeekdayTextProps {
  isSunday?: boolean;
  isSaturday?: boolean;
}

// WeekdayText 정의를 콜백 함수 스타일로 변경
const WeekdayText = styled('div')<WeekdayTextProps>(({ theme, isSunday, isSaturday }) => ({
  flex: 1,
  textAlign: 'center',
  fontSize: '16px', // 적용된 스타일 유지
  fontFamily: 'roboto', // 적용된 스타일 유지
  lineHeight: '20px', // 적용된 스타일 유지
  color: theme.palette.black60.main, // 기본 색상 설정 (theme 사용)
  fontWeight: 400, // 적용된 스타일 유지

  // 조건부 색상 적용
  ...(isSunday && {
    color: theme.palette.red.main,
  }),
  ...(isSaturday && {
    color: theme.palette.blue.main,
  }),
}));

// MonthCalendar 관련
const MonthContainer = styled('div')``;

const MonthTitle = styled('div')`
  text-align: center;
  font-size: 18px;
  font-family: 'roboto';
  line-height: 24px;
  font-weight: 700;
  padding: 0 20px 20px;
  color: ${({ theme }) => theme.palette.black90.main};
`;

// WeekRow 수정: Grid 설정 및 가상 요소 추가
const WeekRowStyled = styled('div')<WeekRowProps>(({ theme, week, startDate, endDate }) => {
  const rangeBackgroundColor = alpha(theme.palette.brand20?.main || '#e7f3ff', 0.8);
  let gradientStart = 100; // 기본값: 배경 없음
  let gradientEnd = 0; // 기본값: 배경 없음
  let hasRangeInRow = false;
  const daysInWeek = 7;

  if (startDate && endDate) {
    week.forEach((day, index) => {
      if (day && day.isBetween(startDate, endDate, 'day', '[]')) {
        hasRangeInRow = true;
        const dayPercentStart = (index / daysInWeek) * 100;
        const dayPercentEnd = ((index + 1) / daysInWeek) * 100;

        if (day.isSame(startDate, 'day')) {
          gradientStart = Math.min(gradientStart, dayPercentStart + 100 / daysInWeek / 2); // 날짜 중간부터 시작
        } else if (day.isBetween(startDate, endDate, 'day', '()')) {
          // 시작/끝 제외 중간
          gradientStart = Math.min(gradientStart, dayPercentStart);
        }

        if (day.isSame(endDate, 'day')) {
          gradientEnd = Math.max(gradientEnd, dayPercentEnd - 100 / daysInWeek / 2); // 날짜 중간에서 끝
        } else if (day.isBetween(startDate, endDate, 'day', '()')) {
          gradientEnd = Math.max(gradientEnd, dayPercentEnd);
        }

        // 시작점 또는 끝점이 아닌 중간 날짜만 있는 경우 처리
        if (day.isBetween(startDate, endDate, 'day', '()')) {
          gradientStart = Math.min(gradientStart, dayPercentStart);
          gradientEnd = Math.max(gradientEnd, dayPercentEnd);
        }
        // 시작/끝이 같은 경우 (단일 선택처럼 처리되지만, 범위이므로 약간의 배경)
        if (startDate.isSame(endDate, 'day') && day.isSame(startDate, 'day')) {
          gradientStart = dayPercentStart + 100 / daysInWeek / 4;
          gradientEnd = dayPercentEnd - 100 / daysInWeek / 4;
        }
        // 시작점만 있는 경우
        else if (day.isSame(startDate, 'day')) {
          gradientStart = Math.min(gradientStart, dayPercentStart + 100 / daysInWeek / 2);
          gradientEnd = Math.max(gradientEnd, dayPercentEnd); // 해당 셀 끝까지
        }
        // 끝점만 있는 경우
        else if (day.isSame(endDate, 'day')) {
          gradientStart = Math.min(gradientStart, dayPercentStart); // 해당 셀 시작부터
          gradientEnd = Math.max(gradientEnd, dayPercentEnd - 100 / daysInWeek / 2);
        }
      }
    });
    // 시작점이 이전주, 끝점은 이번주일 때 시작점 처리
    if (
      !week.some(d => d && d.isSame(startDate, 'day')) && // startDate가 현재 주에 없고
      week.some(d => d && d.isSame(endDate, 'day')) // endDate가 현재 주에 있을 때
    ) {
      gradientStart = 0;
    }
    // 시작점은 이번주, 끝점은 다음주일 때 끝점 처리
    if (
      week.some(d => d && d.isSame(startDate, 'day')) && // startDate가 현재 주에 있고
      !week.some(d => d && d.isSame(endDate, 'day')) // endDate가 현재 주에 없을 때
    ) {
      gradientEnd = 100;
    }
    // 시작/끝 모두 다른 주에 있을 때 (해당 주 전체 배경)
    if (
      !week.some(d => d && d.isSame(startDate, 'day')) &&
      !week.some(d => d && d.isSame(endDate, 'day')) &&
      hasRangeInRow
    ) {
      gradientStart = 0;
      gradientEnd = 100;
    }
  }

  // 스타일 객체 반환 - CSS Grid 대신 Flexbox 사용
  return {
    display: 'flex',
    width: '100%',
    position: 'relative', // ::before 위치 기준
    marginBottom: '20px',
    // WebView 호환성을 위한 추가 스타일
    minHeight: '32px',
    transform: 'translateZ(0)', // 하드웨어 가속 활성화
    backfaceVisibility: 'hidden', // 렌더링 최적화

    // 가상 요소로 배경 그리기
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      height: '32px', // DayCell 높이에 맞춤
      margin: 'auto 0', // 수직 중앙 정렬
      zIndex: 0, // DayCell 뒤
      borderRadius: '8px',
      // 그라데이션 계산 결과 적용
      background:
        hasRangeInRow && gradientEnd > gradientStart
          ? `linear-gradient(to right, transparent ${gradientStart}%, ${rangeBackgroundColor} ${gradientStart}%, ${rangeBackgroundColor} ${gradientEnd}%, transparent ${gradientEnd}%)`
          : 'transparent',
    },
  };
});

// WeekRow 컴포넌트 수정 - 강제 리렌더링을 위한 key 추가
const WeekRow = React.memo(
  ({
    week,
    startDate,
    endDate,
    weekIndex,
    children,
  }: WeekRowProps & { weekIndex: number; children: React.ReactNode }) => {
    // 주별 고유 키 생성 (날짜 기반)
    const weekKey = week
      .filter(day => day !== null)
      .map(day => day?.format('YYYY-MM-DD'))
      .join('-');

    return (
      <WeekRowStyled
        key={`${weekKey}-${weekIndex}`}
        week={week}
        startDate={startDate}
        endDate={endDate}>
        {children}
      </WeekRowStyled>
    );
  },
);

// DayCell 스타일 수정
const DayCellStyled = styled('div')<DayCellProps>(({
  theme,
  isSelected,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isRangePicker,
  isDisabled,
}) => {
  const selectedBackgroundColor = theme.palette.brand50.main;
  const defaultBorderRadius = '8px';

  let cellStyles: any = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: 32,
    height: 32,
    placeSelf: 'center',
    cursor: 'pointer',
    position: 'relative',
    zIndex: 1,
    borderRadius: defaultBorderRadius,
    overflow: 'hidden',
    // WebView 렌더링 안정성을 위한 추가 스타일
    transform: 'translateZ(0)',
    backfaceVisibility: 'hidden',
    willChange: 'transform', // 렌더링 최적화
    margin: '0 auto',
  };

  // 시작점/종료점/선택 배경 및 모서리 처리
  if (isRangeStart || isRangeEnd) {
    cellStyles.color = theme.palette.white.main;
  }
  if (isRangeStart || (isSelected && !isRangePicker)) {
    cellStyles.backgroundColor = selectedBackgroundColor;
    cellStyles.borderTopLeftRadius = defaultBorderRadius;
    cellStyles.borderBottomLeftRadius = defaultBorderRadius;
    cellStyles.borderTopRightRadius = defaultBorderRadius;
    cellStyles.borderBottomRightRadius = defaultBorderRadius;
    // cellStyles['&:hover'] = { backgroundColor: selectedBackgroundColor };
  } else if (isRangeEnd) {
    cellStyles.backgroundColor = selectedBackgroundColor;
    cellStyles.borderTopLeftRadius = defaultBorderRadius;
    cellStyles.borderBottomLeftRadius = defaultBorderRadius;
    cellStyles.borderTopRightRadius = defaultBorderRadius;
    cellStyles.borderBottomRightRadius = defaultBorderRadius;
    // cellStyles['&:hover'] = { backgroundColor: selectedBackgroundColor };
  } else if (isInRange) {
    cellStyles.borderRadius = 0;
    cellStyles.color = theme.palette.black90.main;
    // cellStyles['&:hover'] = { backgroundColor: 'transparent' };
  } else if (isDisabled) {
    cellStyles.cursor = 'default';
    cellStyles.color = theme.palette.text.disabled;
    // cellStyles['&:hover'] = { backgroundColor: 'transparent' };
  } else {
    // cellStyles['&:hover'] = { backgroundColor: theme.palette.action.hover };
  }

  return cellStyles;
});

const DayCell = React.memo(DayCellStyled);

// DayTextProps 인터페이스 수정
interface DayTextProps {
  isOtherMonth?: boolean;
  isSunday?: boolean;
  isSaturday?: boolean;
  isSelected?: boolean;
  isRangeStart?: boolean;
  isRangeEnd?: boolean;
  isInRange?: boolean;
  isDisabled?: boolean;
}

// DayText 스타일 로직 수정
const DayTextStyled = styled('span')<DayTextProps>(({
  theme,
  isOtherMonth,
  isSunday,
  isSaturday,
  isSelected,
  isRangeStart,
  isRangeEnd,
  isInRange,
  isDisabled,
}) => {
  let textColor = theme.palette.black90.main;

  if (isDisabled) {
    textColor = theme.palette.text.disabled;
  } else if (isOtherMonth) {
    textColor = theme.palette.text.disabled;
  } else if (isSelected || isRangeStart || isRangeEnd) {
    textColor = theme.palette.white.main;
  } else if (isInRange) {
    // 범위 내 중간 날짜 -> 검정색 (기본값 유지)
    textColor = theme.palette.black90.main;
  } else if (isSunday) {
    // 일요일 (선택/범위 아닐 때)
    textColor = theme.palette.error.main;
  } else if (isSaturday) {
    // 토요일 (선택/범위 아닐 때)
    textColor = theme.palette.info.main;
  }

  return {
    display: 'inline-block',
    textAlign: 'center',
    position: 'relative',
    zIndex: 1,
    color: textColor, // 계산된 색상 적용
    // WebView 텍스트 렌더링 안정성을 위한 강력한 스타일
    fontSize: '16px',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontWeight: '400',
    lineHeight: '1.2',
    textRendering: 'optimizeLegibility',
    WebkitFontSmoothing: 'antialiased',
    MozOsxFontSmoothing: 'grayscale',
    // 강제 하드웨어 가속
    transform: 'translateZ(0)',
    backfaceVisibility: 'hidden',
    willChange: 'transform',
    // 텍스트가 사라지는 것을 방지하는 추가 스타일
    minWidth: '16px',
    minHeight: '16px',
    // 색상을 강제로 설정 (테마 색상이 제대로 적용되지 않을 경우 대비)
    ...(textColor && {
      color: `${textColor} !important`,
    }),
    // WebView에서 텍스트 선택 방지 (렌더링 최적화)
    userSelect: 'none',
    WebkitUserSelect: 'none',
    MozUserSelect: 'none',
    msUserSelect: 'none',
    // 텍스트 오버플로우 방지
    overflow: 'visible',
    whiteSpace: 'nowrap',
  };
});

const DayText = React.memo(DayTextStyled);

// --- 컴포넌트 구현 (Styled Components 사용) ---

// 요일 헤더 컴포넌트
const WeekdayHeader: React.FC<WeekdayHeaderProps> = () => {
  const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    // className과 style 대신 StyledWeekdayHeader 사용
    <StyledWeekdayHeader>
      {weekdays.map((day, index) => (
        // className 대신 WeekdayText 사용, 조건부 스타일링은 props로 전달
        <WeekdayText key={index} isSunday={index === 0} isSaturday={index === 6}>
          {day}
        </WeekdayText>
      ))}
    </StyledWeekdayHeader>
  );
};

const channel = new BroadcastChannel('calendar-result');

// 단일 월 표시 컴포넌트
const MonthCalendar: React.FC<MonthCalendarProps> = React.memo(
  ({ currentMonth, selectedDate, startDate, endDate, isRangePicker, onSelectDate, minDate }) => {
    // WebView 렌더링 이슈 해결을 위한 강제 리렌더링 state
    const [renderKey, setRenderKey] = useState(0);
    const monthRef = useRef<HTMLDivElement>(null);

    // Intersection Observer를 사용한 가시성 감지
    const isVisible = useVisibilityForceRender(monthRef);

    // MutationObserver를 사용한 텍스트 노드 복구
    useMutationObserver(monthRef);

    // 월이 변경되거나 선택 상태가 변경될 때 강제 리렌더링
    useEffect(() => {
      const timer = setTimeout(() => {
        setRenderKey(prev => prev + 1);
        // WebView에서 강제 리페인트 실행
        forceRepaint();
      }, 50); // 50ms 지연 후 리렌더링

      return () => clearTimeout(timer);
    }, [currentMonth, startDate, endDate, selectedDate]);

    // 가시성이 변경될 때도 리렌더링
    useEffect(() => {
      if (isVisible) {
        const timer = setTimeout(() => {
          setRenderKey(prev => prev + 1);
        }, 100);
        return () => clearTimeout(timer);
      }
    }, [isVisible]);

    // 해당 월의 모든 날짜 생성 (로직 동일)
    const getDaysInMonth = () => {
      const daysInMonth: Array<Dayjs | null> = [];
      const firstDayOfMonth = currentMonth.startOf('month');
      const lastDayOfMonth = currentMonth.endOf('month');

      const startDay = firstDayOfMonth.day();
      for (let i = 0; i < startDay; i++) {
        daysInMonth.push(null);
      }

      for (let i = 1; i <= lastDayOfMonth.date(); i++) {
        daysInMonth.push(dayjs(currentMonth).date(i));
      }
      return daysInMonth;
    };

    // 주 단위로 날짜 그룹화 (로직 동일)
    const getWeeksInMonth = () => {
      const daysInMonth = getDaysInMonth();
      const weeks: Array<Array<Dayjs | null>> = [];
      let week: Array<Dayjs | null> = [];

      daysInMonth.forEach((day, index) => {
        week.push(day);

        if ((index + 1) % 7 === 0 || index === daysInMonth.length - 1) {
          while (week.length < 7) {
            week.push(null);
          }
          weeks.push([...week]);
          week = [];
        }
      });
      return weeks;
    };

    // 날짜 셀 렌더링
    const renderDayCell = (day: Dayjs | null, dayIndex: number) => {
      if (!day) {
        // 빈 셀도 DayCell로 렌더링하여 레이아웃 유지, 클릭 이벤트 없음
        return <DayCell key={`empty-${dayIndex}`} isRangePicker={isRangePicker} />;
      }

      const isSelected = !isRangePicker && selectedDate && day.isSame(selectedDate, 'day');
      const isRangeStart = startDate && day.isSame(startDate, 'day');
      const isRangeEnd = endDate && day.isSame(endDate, 'day');
      const isInRange = startDate && endDate && day.isBetween(startDate, endDate, 'day', '[]');

      const isCurrentMonth = day.month() === currentMonth.month();
      const dayOfWeek = day.day();
      const isSunday = dayOfWeek === 0;
      const isSaturday = dayOfWeek === 6;
      const isDisabled = minDate ? day.isBefore(minDate, 'day') : false;

      return (
        <DayCell
          key={day.format('YYYY-MM-DD')}
          isSelected={isSelected}
          isRangeStart={isRangeStart}
          isRangeEnd={isRangeEnd}
          isInRange={isInRange}
          isRangePicker={isRangePicker}
          onClick={() => isCurrentMonth && !isDisabled && onSelectDate(day)}
          isDisabled={isDisabled}
          style={{
            cursor: isCurrentMonth && !isDisabled ? 'pointer' : 'default',
            opacity: isDisabled ? 0.5 : 1,
          }}>
          <DayText
            isOtherMonth={!isCurrentMonth}
            isSunday={isSunday}
            isSaturday={isSaturday}
            isSelected={isSelected}
            isRangeStart={isRangeStart}
            isRangeEnd={isRangeEnd}
            isInRange={isInRange}
            isDisabled={isDisabled}
            data-date={day.date()}
            data-full-date={day.format('YYYY-MM-DD')}
            style={{
              // 텍스트가 사라지는 것을 방지하는 추가 인라인 스타일
              visibility: 'visible',
              display: 'inline-block',
            }}>
            {day.date()}
          </DayText>
        </DayCell>
      );
    };

    const weeks = getWeeksInMonth();

    return (
      <MonthContainer ref={monthRef}>
        <MonthTitle>{currentMonth.format('YYYY년 M월')}</MonthTitle>

        {weeks.map((week, weekIndex) => (
          <WeekRow
            key={`${currentMonth.format('YYYY-MM')}-week-${weekIndex}-${renderKey}`}
            week={week}
            startDate={startDate}
            endDate={endDate}
            weekIndex={weekIndex}>
            {week.map((day, dayIndex) => (
              <div
                key={day ? day.format('YYYY-MM-DD') : `empty-${dayIndex}`}
                style={{ flex: '1 0 calc(100% / 7)' }}>
                {renderDayCell(day, dayIndex)}
              </div>
            ))}
          </WeekRow>
        ))}
      </MonthContainer>
    );
  },
);

// 단일 날짜 선택 캘린더
export const SingleDatePicker: React.FC<SingleDatePickerProps> = ({
  initialDate,
  initialEndDate,
}) => {
  const navigate = useCustomNavigate();
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(
    initialDate?.isValid() ? initialDate : null,
  );
  const [visibleMonths, setVisibleMonths] = useState<Dayjs[]>([]);
  const baseDate = useRef<Dayjs>(
    initialDate?.isValid() ? initialDate.startOf('month') : dayjs().startOf('month'),
  );
  const scrollRef = useRef<HTMLDivElement>(null);
  const initialScrollDone = useRef(false);

  const validInitialEnd = initialEndDate?.isValid() ? initialEndDate : null;

  const initializeMonths = useCallback(() => {
    const initialMonths: Dayjs[] = [];
    const monthsBefore = 6;
    const monthsAfter = 6;
    for (let i = -monthsBefore; i <= monthsAfter; i++) {
      initialMonths.push(baseDate.current.add(i, 'month'));
    }
    setVisibleMonths(initialMonths);
  }, []);

  useEffect(() => {
    initializeMonths();
  }, [initializeMonths]);

  useEffect(() => {
    if (visibleMonths.length > 0 && !initialScrollDone.current && scrollRef.current) {
      const targetMonthIndex = visibleMonths.findIndex(month =>
        month.isSame(baseDate.current, 'month'),
      );
      if (targetMonthIndex > -1 && scrollRef.current.children[targetMonthIndex]) {
        const targetMonthElement = scrollRef.current.children[targetMonthIndex] as HTMLElement;
        const targetScrollTop = targetMonthElement.offsetTop;

        requestAnimationFrame(() => {
          if (scrollRef.current) {
            scrollRef.current.scrollTop = targetScrollTop - 50;
          }
        });
      }
      initialScrollDone.current = true;
    }
  }, [visibleMonths]);

  const handleSelectDate = useCallback((date: Dayjs) => {
    setSelectedDate(date);
  }, []);

  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const target = e.target as HTMLDivElement;
      const { scrollTop, scrollHeight, clientHeight } = target;
      const scrollThreshold = 150;
      const monthsToAdd = 3;

      if (scrollTop < scrollThreshold && visibleMonths.length > 0) {
        const firstMonth = visibleMonths[0];
        if (!firstMonth) return;
        const newMonths: Dayjs[] = [];

        for (let i = monthsToAdd; i >= 1; i--) {
          newMonths.push(firstMonth.subtract(i, 'month'));
        }
        const previousScrollHeight = scrollHeight;
        setVisibleMonths(prev => [...newMonths, ...prev]);

        requestAnimationFrame(() => {
          if (scrollRef.current) {
            const newScrollHeight = scrollRef.current.scrollHeight;
            scrollRef.current.scrollTop = scrollTop + (newScrollHeight - previousScrollHeight);
          }
        });
      }

      if (scrollHeight - (clientHeight + scrollTop) < scrollThreshold && visibleMonths.length > 0) {
        const lastMonth = visibleMonths[visibleMonths.length - 1];
        if (!lastMonth) return;
        const newMonths: Dayjs[] = [];

        for (let i = 1; i <= monthsToAdd; i++) {
          newMonths.push(lastMonth.add(i, 'month'));
        }
        setVisibleMonths(prev => [...prev, ...newMonths]);
      }
    },
    [visibleMonths],
  );

  const handleConfirm = () => {
    if (selectedDate) {
      channel.postMessage({ mode: 'single', date: selectedDate.format('YYYY-MM-DD') });
      navigate(-1);
      // msgService.postMessage({ type: '', payload: {} });
    } else {
      console.warn('Opener window not found or date not selected.');
      // msgService.postMessage({ type: 'close-page', payload: {} });
      navigate(-1);
    }
  };

  return (
    <CalendarContainer>
      <WeekdayHeader />
      <CalendarScroll ref={scrollRef} onScroll={handleScroll}>
        {visibleMonths.map(monthDate => (
          <MonthCalendar
            key={monthDate.format('YYYY-MM')}
            currentMonth={monthDate}
            selectedDate={selectedDate}
            isRangePicker={false}
            onSelectDate={handleSelectDate}
            minDate={validInitialEnd}
          />
        ))}
      </CalendarScroll>
      <FooterContainer>
        <EventUTypography
          typographyKey="number2B"
          colorKey="brand50"
          style={{ paddingBottom: '12px', lineHeight: '20px' }}>
          {selectedDate ? selectedDate.format('M월 D일 (ddd)') : '날짜를 선택해주세요'}
        </EventUTypography>
        <EventUBtn buttontype="primaryFilled" fullWidth onClick={handleConfirm}>
          확인
        </EventUBtn>
      </FooterContainer>
    </CalendarContainer>
  );
};

// const msgService = new PostMessageService();

// 날짜 범위 선택 캘린더
export const RangeDatePicker: React.FC<RangeDatePickerProps> = ({
  initialStartDate,
  initialEndDate,
}) => {
  const navigate = useCustomNavigate();
  const validInitialStart = initialStartDate?.isValid() ? initialStartDate : null;
  const validInitialEnd = initialEndDate?.isValid() ? initialEndDate : null;

  const [startDate, setStartDate] = useState<Dayjs | null>(validInitialStart);
  const [endDate, setEndDate] = useState<Dayjs | null>(validInitialEnd);
  const [visibleMonths, setVisibleMonths] = useState<Dayjs[]>([]);
  const baseDate = useRef<Dayjs>(
    validInitialStart ? validInitialStart.startOf('month') : dayjs().startOf('month'),
  );
  const scrollRef = useRef<HTMLDivElement>(null);
  const initialScrollDone = useRef(false);

  const initializeMonths = useCallback(() => {
    const initialMonths: Dayjs[] = [];
    const monthsBefore = 6;
    const monthsAfter = 6;
    for (let i = -monthsBefore; i <= monthsAfter; i++) {
      initialMonths.push(baseDate.current.add(i, 'month'));
    }
    setVisibleMonths(initialMonths);
  }, []);

  useEffect(() => {
    initializeMonths();
  }, [initializeMonths]);

  useEffect(() => {
    if (visibleMonths.length > 0 && !initialScrollDone.current && scrollRef.current) {
      const targetMonthIndex = visibleMonths.findIndex(month =>
        month.isSame(baseDate.current, 'month'),
      );
      if (targetMonthIndex > -1 && scrollRef.current.children[targetMonthIndex]) {
        const targetMonthElement = scrollRef.current.children[targetMonthIndex] as HTMLElement;
        const targetScrollTop = targetMonthElement.offsetTop;

        requestAnimationFrame(() => {
          if (scrollRef.current) {
            scrollRef.current.scrollTop = targetScrollTop - 50;
          }
        });
      }
      initialScrollDone.current = true;
    }
  }, [visibleMonths]);

  const handleSelectDate = useCallback(
    (date: Dayjs) => {
      if (!startDate || (startDate && endDate)) {
        setStartDate(date);
        setEndDate(null);
      } else {
        if (date.isBefore(startDate, 'day')) {
          setEndDate(startDate);
          setStartDate(date);
        } else {
          setEndDate(date);
        }
      }
    },
    [startDate, endDate],
  );

  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const target = e.target as HTMLDivElement;
      const { scrollTop, scrollHeight, clientHeight } = target;
      const scrollThreshold = 150;
      const monthsToAdd = 3;

      if (scrollTop < scrollThreshold && visibleMonths.length > 0) {
        const firstMonth = visibleMonths[0];
        if (!firstMonth) return;
        const newMonths: Dayjs[] = [];
        for (let i = monthsToAdd; i >= 1; i--) {
          newMonths.push(firstMonth.subtract(i, 'month'));
        }
        const previousScrollHeight = scrollHeight;
        setVisibleMonths(prev => [...newMonths, ...prev]);
        requestAnimationFrame(() => {
          if (scrollRef.current) {
            const newScrollHeight = scrollRef.current.scrollHeight;
            scrollRef.current.scrollTop = scrollTop + (newScrollHeight - previousScrollHeight);
          }
        });
      }

      if (scrollHeight - (clientHeight + scrollTop) < scrollThreshold && visibleMonths.length > 0) {
        const lastMonth = visibleMonths[visibleMonths.length - 1];
        if (!lastMonth) return;
        const newMonths: Dayjs[] = [];
        for (let i = 1; i <= monthsToAdd; i++) {
          newMonths.push(lastMonth.add(i, 'month'));
        }
        setVisibleMonths(prev => [...prev, ...newMonths]);
      }
    },
    [visibleMonths],
  );

  // const formatDateRangeText = () => {
  //   if (!startDate) return '날짜 범위를 선택해주세요';
  //   const start = startDate.format('M월 D일 (ddd)');
  //   if (!endDate) return `${start} ~`;
  //   const end = endDate.format('M월 D일 (ddd)');
  //   return `${start} ~ ${end}`;
  // };

  const handleConfirm = () => {
    if (startDate && endDate) {
      channel.postMessage({
        mode: 'range',
        startDate: startDate.format('YYYY-MM-DD'),
        endDate: endDate.format('YYYY-MM-DD'),
      });

      navigate(-1);
      // msgService.postMessage({ type: 'close-page', payload: {} });
    } else {
      console.warn('Opener window not found or date range not fully selected.');
      navigate(-1);
      // msgService.postMessage({ type: 'close-page', payload: {} });
    }
  };

  return (
    <CalendarContainer>
      <WeekdayHeader />
      <CalendarScroll ref={scrollRef} onScroll={handleScroll}>
        {visibleMonths.map(monthDate => (
          <MonthCalendar
            key={monthDate.format('YYYY-MM')}
            currentMonth={monthDate}
            startDate={startDate}
            endDate={endDate}
            isRangePicker={true}
            onSelectDate={handleSelectDate}
          />
        ))}
      </CalendarScroll>

      <FooterContainer>
        <DateWrapper>
          <EventUTypography
            typographyKey="number2B"
            colorKey="brand50"
            style={{ minWidth: '100px' }}>
            {startDate ? startDate.format('M월 D일 (ddd)') : ''}
          </EventUTypography>
          <EventUTypography typographyKey="number2" colorKey="black60">
            ~
          </EventUTypography>
          <EventUTypography
            typographyKey="number2B"
            colorKey="brand50"
            style={{ minWidth: '100px' }}>
            {endDate ? endDate.format('M월 D일 (ddd)') : '종료일'}
          </EventUTypography>
        </DateWrapper>
        <EventUBtn
          buttontype="primaryFilled"
          fullWidth
          onClick={handleConfirm}
          disabled={!startDate || !endDate}>
          확인
        </EventUBtn>
      </FooterContainer>
    </CalendarContainer>
  );
};

// 앱의 메인 컴포넌트
export const CalendarApp = () => {
  const [searchParams] = useSearchParams();

  const mode = searchParams.get('mode') || 'range';
  const initialStartParam = searchParams.get('start');
  const initialEndParam = searchParams.get('end');
  const initialDateParam = searchParams.get('date');

  const initialStartDate =
    initialStartParam && dayjs(initialStartParam).isValid() ? dayjs(initialStartParam) : null;
  const initialEndDate =
    initialEndParam && dayjs(initialEndParam).isValid() ? dayjs(initialEndParam) : null;
  const initialDate =
    initialDateParam && dayjs(initialDateParam).isValid() ? dayjs(initialDateParam) : null;

  return (
    <AppContainer>
      {mode === 'range' ? (
        <RangeDatePicker initialStartDate={initialStartDate} initialEndDate={initialEndDate} />
      ) : (
        <SingleDatePicker initialDate={initialDate} initialEndDate={initialEndDate} />
      )}
    </AppContainer>
  );
};

export default CalendarApp;

const FooterContainer = styled(FixedBottomContainer)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 8px 0;
  background-color: ${({ theme }) => theme.palette.white.main};
  border: 0;
  // border-top: 1px solid ${({ theme }) => theme.palette.black6.main};
  box-shadow: 0 -3px 6px rgba(0, 0, 0, 0.08); /* y-offset과 blur 조절, 투명도 약간 조절 */
  transform: translateZ(0); /* WebView 렌더링 이슈 해결 */
`;

const DateWrapper = styled('div')`
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-evenly;
  padding-bottom: 12px;
  line-height: 20px;
  > span {
    text-align: center;
  }
`;
