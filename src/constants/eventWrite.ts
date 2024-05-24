import { Event } from 'types/event';

export const applyUrlFormDefaultValues: Event.Write.ApplyUrlFormValues = {
  eventApplyUrl: 'https://',
};

export const detailFormDefaultValues: Event.Write.DetailFormValues = {
  eventApplyUrl: '',
  eventApplyPlatformId: 0,
  eventHost: '',
  eventImageFile: '',
  eventApplyTypeId: 0,
  eventNm: '',
  eventHint: '',
  eventContent: '',
  keywordList: [],
  eventDtRange: {
    eventStartDt: '',
    eventEndDt: '',
  },
  eventAnnouncementDt: '',
  eventAnnouncementTypeId: 0,
  isGuidelineChecked: false,
};
