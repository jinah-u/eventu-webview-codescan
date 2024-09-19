import {
  applyUrlFormSchema,
  detailFormSchema,
  detailFormStep1Schema,
  detailFormStep2Schema,
  detailFormStep3Schema,
} from 'pages/event/write/schema';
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
      eventImageFileId?: number;
      eventThumbnailImageFileId?: number;
      keywordList: Keyword.Keyword[];
    };
    type Modify = Register;
    type SetInterest = {
      interestYn: 'Y' | 'N';
    };
    type SetApply = {
      applyYn: 'Y' | 'N';
    };
    type Report = {
      eventReportSelectionId: number;
      eventReportComment?: string;
    };
  }

  namespace Response {
    type Existence = {
      existYn: 'Y' | 'N';
    };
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
    };
    type LinkHistory = {
      eventLinkHistoryId: number;
      registerMemberId: number;
      registerDtm: number;
    };
    type ApplyHistory = {
      eventApplyHistoryId: number;
      registerMemberId: number;
      registerDtm: number;
    };
    type RegisterApplyHistory = {
      eventApplyHistoryId: number;
      pointHistoryId: number;
    };
    type Codes = {
      eventApplyTypeList: ApplyType[];
      eventApplyPlatformList: ApplyPlatform[];
      keywordCategoryList: Keyword.KeywordCategory[];
      reportSelectionList: ReportSelection[];
    };
    type Interest = {
      eventId?: number;
      interestYn: 'Y' | 'N';
    };
    type List = {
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
    type Apply = {
      applyYn: 'Y' | 'N';
    };
    type SetApply = {
      applyYn: 'Y' | 'N';
      earnedPoint: number;
    };
    type Report = {
      reportYn: 'Y' | 'N';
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
  interface ReportSelection {
    eventReportSelectionId: number;
    selectionDesc: string;
    displayOrder: number;
    commentableYn: 'Y' | 'N';
  }

  declare namespace Write {
    type ApplyUrlFormValues = InferType<typeof applyUrlFormSchema>;
    type Step1Values = InferType<typeof detailFormStep1Schema>;
    type Step2Values = InferType<typeof detailFormStep2Schema>;
    type Step3Values = InferType<typeof detailFormStep3Schema>;
    type DetailFormValues = InferType<typeof detailFormSchema>;
  }

  declare namespace Report {
    type FormValues = {
      eventReportSelectionId: number;
      eventReportComment?: string;
    };
  }
}
