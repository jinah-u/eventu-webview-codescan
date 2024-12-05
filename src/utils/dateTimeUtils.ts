import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/ko';
import isTody from 'dayjs/plugin/isToday';
import isBetween from 'dayjs/plugin/isBetween';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import relativeTime from 'dayjs/plugin/relativeTime';
import updateLocale from 'dayjs/plugin/updateLocale';
import duration from 'dayjs/plugin/duration';
import minMax from 'dayjs/plugin/minMax';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import React from 'react';

type DifferenceUnit = 'day' | 'hour' | 'minute' | 'second';
interface DateTimeUtils {
  init(): void;
  today(): dayjs.Dayjs;
  YYYYMMDD(date: dayjs.Dayjs | string | number): string;
  dashedYYYYMMDD(date: dayjs.Dayjs | string | number): string;
  slashYYMMDD(date: dayjs.Dayjs | string | number): string;
  HHMMSS(date: dayjs.Dayjs | string | number): string;
  toZero(date: Dayjs): Dayjs;
  toDayYYYYMMDD(): string;
  calcDDay(targetDate: dayjs.Dayjs): number;
  timeRemainingCalculator(endDt: dayjs.Dayjs, differenceUnit: DifferenceUnit): number;
  luckyPrizeDateCalculation(endDt: dayjs.Dayjs): string;
  eventEndDateCalculation(endDt: dayjs.Dayjs): string;

  deliverTimeCalculate(deliveredDtm: string | undefined): React.ReactNode | undefined;
}
const dateTimeUtils: DateTimeUtils = {
  init() {
    // 한국어로 설정
    dayjs.locale('ko');
    // 로케일 업데이트 플러그인 추가
    dayjs.extend(updateLocale);
    dayjs.updateLocale('ko', {
      /* 추가 */
    });
    // 오늘인지 확인하는 플러그인 추가
    dayjs.extend(isTody);
    // 범위 확인 플러그인 추가
    dayjs.extend(isBetween);
    // 날짜 형식 지원 플러그인 추가
    dayjs.extend(localizedFormat);
    console.log(dayjs().format('LLLL'));
    // 상대 시간 플러그인 추가
    dayjs.extend(relativeTime);
    dayjs.extend(duration);
    dayjs.extend(minMax);
    dayjs.extend(customParseFormat);
  },
  today() {
    return dayjs();
  },
  YYYYMMDD(date: Dayjs | string | number) {
    if (typeof date === 'string') date = dayjs(date);
    else if (typeof date === 'number') date = dayjs.unix(date);

    return date.format('YYYY.MM.DD');
  },
  dashedYYYYMMDD(date: Dayjs | string | number) {
    if (typeof date === 'string') date = dayjs(date);
    else if (typeof date === 'number') date = dayjs.unix(date);

    return date.format('YYYY-MM-DD');
  },
  slashYYMMDD(date: Dayjs | string | number) {
    if (typeof date === 'string') date = dayjs(date);
    else if (typeof date === 'number') date = dayjs.unix(date);

    return date.format('YYYY-MM-DD');
  },
  HHMMSS(date: Dayjs | string | number) {
    if (typeof date === 'string') date = dayjs(date);
    else if (typeof date === 'number') date = dayjs.unix(date);

    return date.format('HH:mm:ss');
  },
  toDayYYYYMMDD: () => dayjs().format('YYYY.MM.DD'),
  toZero(date: Dayjs) {
    return date.set('hour', 0).set('minute', 0).set('second', 0).set('millisecond', 0);
  },
  calcDDay: targetDate => {
    targetDate = dateTimeUtils.toZero(targetDate);
    const todayDate = dateTimeUtils.toZero(dateTimeUtils.today());
    return targetDate.diff(todayDate, 'day');
  },
  timeRemainingCalculator: (endDt, differenceUnit) => {
    const today = dateTimeUtils.today();
    switch (differenceUnit) {
      case 'day':
        return dateTimeUtils.calcDDay(endDt);
      case 'hour':
        return endDt.diff(today, 'hour') % 24;
      case 'minute':
        return endDt.diff(today, 'minute') % 60;
      case 'second':
        return endDt.diff(today, 'second') % 60;
    }
  },
  luckyPrizeDateCalculation: endDt => {
    /* 잔여시간이 24시간 이상일 시, D-n으로 표기한다. 24시간 미만일 시 HH:mm:ss로 표기한다. */
    const dDay = dateTimeUtils.calcDDay(endDt);
    if (dDay >= 1) {
      return `D-${dDay}`;
    } else if (dDay >= 0) {
      return `${dateTimeUtils.timeRemainingCalculator(endDt, 'hour')} : ${dateTimeUtils.timeRemainingCalculator(endDt, 'minute')} : ${dateTimeUtils.timeRemainingCalculator(endDt, 'second')}`;
    }
    return `00 : 00 : 00`;
  },
  /* 이벤트 마감 D-day 표시 함수 */
  eventEndDateCalculation: endDt => {
    const dDay = dateTimeUtils.calcDDay(endDt);
    if (dDay < 0) {
      return '이벤트 종료';
    }
    if (dDay === 0) {
      return '오늘마감';
    }

    return `D-${dateTimeUtils.calcDDay(endDt)}`;
  },
  deliverTimeCalculate(deliveredDtm: string | undefined): React.ReactNode | undefined {
    const now = dayjs();
    const dtm = dayjs(deliveredDtm);
    const diffDay = now.diff(dtm, 'days');
    if (diffDay === 0) {
      const diffHour = now.diff(dtm, 'hours');
      if (diffHour === 0) {
        const diffMin = now.diff(dtm, 'minutes');
        if (diffMin === 0) {
          return '방금';
        }
        return `${diffMin}분 전`;
      }
      return `${diffHour}시간 전`;
    } else if (diffDay >= 1 && diffDay < 7) {
      return `${diffDay}일 전`;
    } else if (diffDay === 7) {
      return '1주 전';
    }
    return dtm.format('M월 D일');
  },
};
export default dateTimeUtils;
