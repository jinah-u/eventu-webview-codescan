import { Event } from 'types';

export const applyUrlFormDefaultValues: Event.Write.ApplyUrlFormValues = {
  eventApplyUrl: 'https://',
};

export const detailFormDefaultValues: Event.Write.DetailFormValues = {
  eventApplyUrl: '',
  eventApplyPlatformId: 0,
  eventHost: '',
  eventImageFile: '',
  eventImageFileId: 0,
  eventThumbnailImageFileId: 0,
  eventApplyTypeId: 0,
  eventNm: '',
  eventHint: '',
  eventContent: '',
  keyword: { keywordList: [], candidateList: [], candidate: undefined, inputValue: '' },
  eventDtRange: {
    eventStartDt: '',
    eventEndDt: '',
  },
  eventAnnouncementDt: '',
  eventAnnouncementTypeId: 0,
  isGuidelineChecked: false,
};

export const UPLOAD = {
  MAIN: {
    savePath: '/event/main',
    width: 720,
    height: 720,
    isDaily: true,
  },
  THUMBNAIL: {
    savePath: '/event/thumbnail',
    width: 360,
    height: 360,
    isDaily: true,
  },
};
