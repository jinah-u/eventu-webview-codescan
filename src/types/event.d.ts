import {
  applyUrlFormSchema,
  detailFormSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
  detailFormStep3Schema,
} from 'pages/event/write/formValidator';
import { InferType } from 'yup';

declare module Event {
  namespace Request {
    type Existence = {
      eventApplyUrl: string;
    };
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
    type Modify = Register;
  }

  namespace Response {
    type Existence = {
      existYn: 'Y' | 'N';
    };
    type Register = {
      eventId: number;
    };
    type Modify = null;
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
      verifyYn: 'Y' | 'N';
      deleteYn: 'Y' | 'N';
      blockYn: 'Y' | 'N';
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

  interface AnnouncementType {
    label: string;
    value: number;
    displayOrder: number;
    displayYn: 'Y' | 'N';
  }
  interface ApplyPlatform {
    label: string;
    value: number;
    iconUrl: string;
    displayOrder: number;
    displayYn: 'Y' | 'N';
  }
  interface ApplyType {
    label: string;
    value: number;
    displayOrder: number;
    displayYn: 'Y' | 'N';
  }
  interface Keyword {
    keywordCategoryId: number;
    keywordCategoryNm?: string;
    keywordId?: number;
    keywordNm: string;
    displayOrder?: number;
  }

  declare namespace Write {
    type ApplyUrlFormValues = InferType<typeof applyUrlFormSchema>;
    type Step1Values = InferType<typeof detailFormStep1Schema>;
    type Step2Values = InferType<typeof detailFormStep2Schema>;
    type Step3Values = InferType<typeof detailFormStep3Schema>;
    type DetailFormValues = InferType<typeof detailFormSchema>;
  }
}
