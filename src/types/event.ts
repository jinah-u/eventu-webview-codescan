import {
  applyUrlFormSchema,
  detailFormSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
  detailFormStep3Schema,
  eventWriteStep1Schema,
  eventWriteStep2Schema,
  eventWriteStep3Schema,
  eventWriteStep4Schema,
} from 'pages/event/renewalWrite/schema';
import { InferType } from 'yup';
import Keyword from './keyword';

namespace Event {
  export namespace Request {
    export type Existence = {
      eventApplyUrl: string;
    };
    export type Register = {
      eventApplyUrl: string;
      eventNm: string;
      eventContent: string;
      eventHost: string;
      eventApplyTypeId: number;
      eventApplyPlatformId: number;
      eventStartDt: number;
      eventEndDt: number;
      keywordList: Keyword.Keyword[];
      eventHint?: string;
      eventImageFileId?: number;
      eventThumbnailImageFileId?: number;
      eventAnnouncementTypeId?: number;
      eventAnnouncementDt?: number;
    };
    export type Modify = Register;
    export type SetInterest = {
      interestYn: 'Y' | 'N';
    };
    export type SetApply = {
      applyYn: 'Y' | 'N';
    };
    export type Report = {
      eventReportSelectionId: number;
      eventReportComment?: string;
    };
  }

  export namespace Response {
    export type Existence = {
      existYn: 'Y' | 'N';
    };
    export type Register = {
      eventId: number;
    };
    export type Detail = {
      eventId: number;
      eventNm: string;
      eventApplyUrl: string;
      eventContent: string;
      eventHint: string;
      eventHost: string;
      eventApplyTypeId: number;
      eventApplyPlatformId: number;
      eventAnnouncementTypeId: number | null;
      eventAnnouncementDt: number | null;
      eventStartDt: number;
      eventEndDt: number;
      verifyYn: 'Y' | 'N';
      deleteYn: 'Y' | 'N';
      blockYn: 'Y' | 'N';
      isMineYn: 'Y' | 'N';
      eventImageFileId: number;
      eventThumbnailImageFileId: number;
      eventImageUrl: string;
      eventThumbnailImageUrl: string;
      keywordList: Keyword.Keyword[];
      eventViews: number;
      eventApplicants: number;
      eventInterests: number;
      registerMemberId: number;
      registerDtm: number;
      updateMemberId: number;
      updateDtm: number;
      eventType: string;
      point: number;
      pointLimitReachedYn: 'Y' | 'N';
    };
    export type LinkHistory = {
      eventLinkHistoryId: number;
      registerMemberId: number;
      registerDtm: number;
    };
    export type ApplyHistory = {
      eventApplyHistoryId: number;
      registerMemberId: number;
      registerDtm: number;
    };
    export type RegisterApplyHistory = {
      eventApplyHistoryId: number;
      pointHistoryId: number;
    };
    export type Codes = {
      eventApplyTypeList: ApplyType[];
      eventApplyPlatformList: ApplyPlatform[];
      keywordCategoryList: Keyword.KeywordCategory[];
      reportSelectionList: ReportSelection[];
    };
    export type Interest = {
      eventId?: number;
      interestYn: 'Y' | 'N';
    };
    export type InterestCount = {
      eventId?: number;
      interestCount: number;
    };
    export type List = {
      eventId: number;
      eventNm: string;
      eventApplyTypeId: number;
      eventApplyPlatformId: number;
      eventEndDt: number;
      verifyYn: 'Y' | 'N';
      deleteYn: 'Y' | 'N';
      blockYn: 'Y' | 'N';
      eventThumbnailImageUrl: string;
      keywordList: Keyword.Keyword[];
      eventApplicants: number;
    };
    export type Apply = {
      applyYn: 'Y' | 'N';
    };
    export type SetApply = {
      applyYn: 'Y' | 'N';
      earnedPoint: number;
    };
    export type Report = {
      reportYn: 'Y' | 'N';
    };
    export type BonusPoint = {
      firstWrite: boolean;
      weekend: boolean;
    };
  }

  export interface AnnouncementType {
    label: string;
    value: number;
    displayOrder: number;
    displayYn: 'Y' | 'N';
  }
  export interface EventHubType {
    label: string;
    value: number;
    displayOrder: number;
    displayYn: 'Y' | 'N';
  }
  export interface ApplyPlatform {
    label: string;
    value: number;
    iconUrl: string;
    imgUrl: string;
    colorIconUrl: string;
    displayOrder: number;
    displayYn: 'Y' | 'N';
  }
  export interface ApplyType {
    label: string;
    value: number;
    displayOrder: number;
    displayYn: 'Y' | 'N';
  }
  export interface ReportSelection {
    eventReportSelectionId: number;
    selectionDesc: string;
    displayOrder: number;
    commentableYn: 'Y' | 'N';
  }

  export declare namespace Write {
    type ApplyUrlFormValues = InferType<typeof applyUrlFormSchema>;
    type Step1Values = InferType<typeof detailFormStep1Schema>;
    type Step2Values = InferType<typeof detailFormStep2Schema>;
    type Step3Values = InferType<typeof detailFormStep3Schema>;
    type DetailFormValues = InferType<typeof detailFormSchema>;
  }

  export declare namespace Report {
    type FormValues = {
      eventReportSelectionId: number;
      eventReportComment?: string;
    };
  }

  export declare namespace WriteRenewal {
    type EventWriteStep1 = InferType<typeof eventWriteStep1Schema>;
    type EventWriteStep2 = InferType<typeof eventWriteStep2Schema>;
    type EventWriteStep3 = InferType<typeof eventWriteStep3Schema>;
    type EventWriteStep4 = InferType<typeof eventWriteStep4Schema>;
    type EventWriteFormValues = {
      eventApplyPlatformId: number;
      eventHost: string;
      isGuidelineChecked: boolean;
      eventNm: string;
      eventApplyUrl: string;
      eventImageFile?: string;
      eventImageFileId?: number;
      eventThumbnailImageFileId?: number;
      eventApplyTypeId: number;
      eventDtRange: {
        eventStartDt?: string;
        eventEndDt?: string;
      };
      eventAnnouncementDt?: string;
      keywordList: Keyword.Keyword[];
      eventHint?: string;
      eventContent: string;
    };
  }
}
export default Event;
