import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface EventApplyTypeAction {}
export interface EventApplyTypeState {
  eventApplyTypes: {
    label: string;
    value: number;
    displayOrder: number;
    displayYn: string;
  }[];
}
const eventApplyTypeStore = create<EventApplyTypeState & EventApplyTypeAction>()(
  devtools(set => ({
    eventApplyTypes: [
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
  })),
);
export default eventApplyTypeStore;
