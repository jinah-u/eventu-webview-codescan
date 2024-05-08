import { Event } from 'types/event';

export const applyUrlFormDefaultValues: Event.Write.ApplyUrlFormValues = {
  eventApplyUrl: 'https://',
};

export const detailFormDefaultValues: Event.Write.DetailFormValues = {
  eventApplyUrl: '',
  eventApplyPlatformId: 0,
  eventHost: '',
  eventImageFile: '',
  eventApplyTypeId: 1,
  eventNm: '',
  eventContent: '',
  keywordList: [],
  eventDtRange: {
    eventStartDt: '2018-01-01',
    eventEndDt: '2020-01-01',
  },
  eventAnnouncementTypeId: 0,
  isGuidelineChecked: false,
};
