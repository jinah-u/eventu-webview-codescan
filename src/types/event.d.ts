import {
  applyUrlFormSchema,
  detailFormSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
  detailFormStep3Schema,
} from 'pages/event/write/validator';
import { InferType } from 'yup';

declare module Event {
  interface Keyword {
    keywordCategoryId: number;
    keywordCategoryNm?: string;
    keywordNm: string;
  }

  namespace Request {
    type Register = {
      eventApplyUrl: string;
      eventNm: string;
      eventHint?: string;
      eventContent: string;
      eventHost: string;
      eventApplyTypeId: number;
      eventApplyPlatformId: number;
      eventAnnouncementTypeId?: number;
      eventAnnouncementDt?: number;
      eventStartDt: number;
      eventEndDt: number;
      eventImageFileId: number;
      keywordList: Keyword[];
    };
  }
  namespace Response {
    type Register = {
      eventId: number;
    };
    type Detail = {
      eventId: number;
      eventNm: string;
      eventApplyUrl: string;
      eventContent: string;
      eventHint: string;
      eventHost: string;
      eventApplyTypeId: number;
      eventApplyPlatformId: number;
      eventAnnouncementTypeId: number;
      eventAnnouncementDt: number;
      eventStartDt: number;
      eventEndDt: number;
      verifyYn: string;
      deleteYn: string;
      blockYn: string;
      eventImageUrl: string;
      keywordList: Keyword[];
      eventViews: number;
      eventApplicants: number;
      eventInterests: number;
      registerMemberId: number;
      registerDtm: number;
      updateMemberId: number;
      updateDtm: number;
    };
  }

  declare namespace Write {
    type ApplyUrlFormValues = InferType<typeof applyUrlFormSchema>;
    type Step1Values = InferType<typeof detailFormStep1Schema>;
    type Step2Values = InferType<typeof detailFormStep2Schema>;
    type Step3Values = InferType<typeof detailFormStep3Schema>;
    type DetailFormValues = InferType<typeof detailFormSchema>;
  }
}
