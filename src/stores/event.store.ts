import { EventService } from 'services/eventService';
import { Event, Keyword } from 'types';
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface EventState {
  // constant
  announcementTypes: Event.AnnouncementType[];
  // load from server
  applyTypes: Event.ApplyType[];
  applyPlatforms: Event.ApplyPlatform[];
  keywordCategories: Keyword.KeywordCategory[];
  reportSelections: Event.ReportSelection[];
}
export interface EventAction {
  fetchCodes: () => void;
}
export const storageKey = 'event';

const service = new EventService();
const eventStore = create<EventState & EventAction>()(
  devtools(
    persist(
      set => ({
        // states
        announcementTypes: [
          {
            label: '홈페이지 발표',
            value: 1,
            displayOrder: 2,
            displayYn: 'Y',
          },
          {
            label: '개별 발표',
            value: 2,
            displayOrder: 1,
            displayYn: 'Y',
          },
        ],
        applyTypes: [
          {
            label: '팔로우/구독',
            value: 1,
            displayOrder: 14,
            displayYn: 'Y',
          },
          {
            label: '단순응모',
            value: 2,
            displayOrder: 13,
            displayYn: 'Y',
          },
          {
            label: '체험단',
            value: 3,
            displayOrder: 12,
            displayYn: 'Y',
          },
          {
            label: '퀴즈',
            value: 4,
            displayOrder: 11,
            displayYn: 'Y',
          },
          {
            label: '즉석당첨',
            value: 5,
            displayOrder: 10,
            displayYn: 'Y',
          },
          {
            label: '선착순',
            value: 6,
            displayOrder: 9,
            displayYn: 'Y',
          },
          {
            label: '샘플 증정',
            value: 7,
            displayOrder: 8,
            displayYn: 'Y',
          },
          {
            label: '앱 설치',
            value: 8,
            displayOrder: 7,
            displayYn: 'Y',
          },
          {
            label: '인증샷',
            value: 9,
            displayOrder: 6,
            displayYn: 'Y',
          },
          {
            label: '신규 가입',
            value: 10,
            displayOrder: 5,
            displayYn: 'Y',
          },
          {
            label: '공유/초대',
            value: 11,
            displayOrder: 4,
            displayYn: 'Y',
          },
          {
            label: '출석체크',
            value: 12,
            displayOrder: 3,
            displayYn: 'Y',
          },
          {
            label: '라이브 참여',
            value: 13,
            displayOrder: 2,
            displayYn: 'Y',
          },
          {
            label: '기타',
            value: 14,
            displayOrder: 1,
            displayYn: 'Y',
          },
        ],
        applyPlatforms: [
          {
            label: '웹사이트',
            value: 1,
            iconUrl:
              'https://dev-bimg.eventu.co.kr/images/app/event/20231212165235_eventItem_1.jpg',
            displayOrder: 6,
            displayYn: 'Y',
          },
          {
            label: '유튜브',
            value: 2,
            iconUrl:
              'https://dev-bimg.eventu.co.kr/images/app/event/20231212165235_eventItem_2.jpg',
            displayOrder: 5,
            displayYn: 'Y',
          },
          {
            label: '인스타그램',
            value: 3,
            iconUrl:
              'https://dev-bimg.eventu.co.kr/images/app/event/20231212165235_eventItem_1.jpg',
            displayOrder: 4,
            displayYn: 'Y',
          },
          {
            label: '블로그/카페',
            value: 4,
            iconUrl:
              'https://dev-bimg.eventu.co.kr/images/app/event/20231212165235_eventItem_2.jpg',
            displayOrder: 3,
            displayYn: 'Y',
          },
          {
            label: '페이스북',
            value: 5,
            iconUrl:
              'https://dev-bimg.eventu.co.kr/images/app/event/20231212165235_eventItem_1.jpg',
            displayOrder: 2,
            displayYn: 'Y',
          },
          {
            label: '기타',
            value: 6,
            iconUrl:
              'https://dev-bimg.eventu.co.kr/images/app/event/20231212165235_eventItem_2.jpg',
            displayOrder: 1,
            displayYn: 'Y',
          },
        ],
        keywordCategories: [
          {
            keywordCategoryId: 2,
            keywordCategoryNm: '카페',
            categoryImageUrl: '',
            displayOrder: 10,
          },
          {
            keywordCategoryId: 3,
            keywordCategoryNm: '식품',
            categoryImageUrl: '',
            displayOrder: 9,
          },
          {
            keywordCategoryId: 4,
            keywordCategoryNm: '상품권',
            categoryImageUrl: '',
            displayOrder: 8,
          },
          {
            keywordCategoryId: 5,
            keywordCategoryNm: '편의점',
            categoryImageUrl: '',
            displayOrder: 7,
          },
          {
            keywordCategoryId: 6,
            keywordCategoryNm: '문화',
            categoryImageUrl: '',
            displayOrder: 6,
          },
          {
            keywordCategoryId: 7,
            keywordCategoryNm: '테크/가전',
            categoryImageUrl: '',
            displayOrder: 5,
          },
          {
            keywordCategoryId: 8,
            keywordCategoryNm: '패션/뷰티',
            categoryImageUrl: '',
            displayOrder: 4,
          },
          {
            keywordCategoryId: 9,
            keywordCategoryNm: '여행/숙박',
            categoryImageUrl: '',
            displayOrder: 3,
          },
          {
            keywordCategoryId: 1,
            keywordCategoryNm: '기타',
            categoryImageUrl: '',
            displayOrder: 1,
          },
        ],
        reportSelections: [
          {
            eventReportSelectionId: 1,
            selectionDesc: '중복이벤트',
            displayOrder: 6,
            commentableYn: 'N',
          },
          {
            eventReportSelectionId: 2,
            selectionDesc: '사기·스팸',
            displayOrder: 5,
            commentableYn: 'N',
          },
          {
            eventReportSelectionId: 3,
            selectionDesc: '광고·개인홍보',
            displayOrder: 4,
            commentableYn: 'N',
          },
          {
            eventReportSelectionId: 4,
            selectionDesc: '이벤트 링크가 달라요',
            displayOrder: 3,
            commentableYn: 'N',
          },
          {
            eventReportSelectionId: 5,
            selectionDesc: '이벤트 정보 수정이 필요해요',
            displayOrder: 2,
            commentableYn: 'Y',
          },
          {
            eventReportSelectionId: 6,
            selectionDesc: '기타사유',
            displayOrder: 1,
            commentableYn: 'Y',
          },
        ],

        // actions
        fetchCodes: () => {
          service
            .requestGetEventCodes()
            .then(result => {
              set({
                applyTypes: result?.eventApplyTypeList.sort(
                  (a, b) => b.displayOrder - a.displayOrder,
                ),
                applyPlatforms: result?.eventApplyPlatformList.sort(
                  (a, b) => b.displayOrder - a.displayOrder,
                ),
                keywordCategories: result?.keywordCategoryList.sort(
                  (a, b) => b.displayOrder - a.displayOrder,
                ),
                reportSelections: result?.reportSelectionList.sort(
                  (a, b) => b.displayOrder - a.displayOrder,
                ),
              });
            })
            .catch(ex => {
              console.error(ex);
            });
        },
      }),
      { name: storageKey },
    ),
  ),
);

export default eventStore;
