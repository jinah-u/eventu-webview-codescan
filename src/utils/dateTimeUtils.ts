import dayjs from 'dayjs';
import 'dayjs/locale/ko';
import isTody from 'dayjs/plugin/isToday';
import isBetween from 'dayjs/plugin/isBetween';
import localizedFormat from 'dayjs/plugin/localizedFormat';

interface DateTimeUtils {
  init: () => any;
  today: () => dayjs.Dayjs;
  YYYYMMDD: (date: dayjs.Dayjs) => string;
  HHMMSS: (date: dayjs.Dayjs) => string;
  toDayYYYYMMDD: () => string;
  calcDDay: (date: string) => number;
}
const dateTimeUtils: DateTimeUtils = {
  init: () => {
    // 한국어로 설정
    dayjs.locale('ko');
    console.log('locale : ' + dayjs().locale());
    // 오늘인지 확인하는 플러그인 추가
    dayjs.extend(isTody);
    console.log('is today', dayjs().isToday());
    // 범위 확인 플러그인 추가
    dayjs.extend(isBetween);
    // 날짜 형식 지원 플러그인 추가
    dayjs.extend(localizedFormat);
    console.log(dayjs().format('LLLL'));
  },
  today: () => dayjs(),
  YYYYMMDD: (date: dayjs.Dayjs) => date.format('YYYY.MM.DD'),
  HHMMSS: (date: dayjs.Dayjs) => date.format('HH:mm:ss'),
  toDayYYYYMMDD: () => dayjs().format('YYYY.MM.DD'),
  calcDDay: (date: string) => {
    const today = dayjs();
    return dayjs(date).diff(today, 'day');
  },
};
export default dateTimeUtils;
