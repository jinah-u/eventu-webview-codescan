import dayjs from 'dayjs';

namespace Magazine {
  export interface Item {
    magazineId: number;
    magazineCategoryId: number;
    categoryNm: string;
    magazineNm: string;
    thumbnailImgUrl: string;
    imageUrl: string;
    keywordId1: number;
    keywordCategoryId1: number | null;
    keywordNm1: string;
    keywordImgUrl1: string;
    keywordId2: number;
    keywordCategoryId2: number | null;
    keywordNm2: string;
    keywordImgUrl2: string;
    keywordId3: number;
    keywordCategoryId3: number | null;
    keywordNm3: string;
    keywordImgUrl3: string;
    displayOrder: number;
    displayStartDtm: dayjs.Dayjs | number | undefined;
    displayEndDtm: dayjs.Dayjs | number | undefined;
    deleteYn: 'Y' | 'N';
    categoryDisplayYn: 'Y' | 'N';
    registerDtm: dayjs.Dayjs | number;
    registerMemberId: number;
    updateDtm: dayjs.Dayjs | number | undefined;
    updateMemberId: number | undefined;
    getPoint: number;
  }
  export interface Category {
    magazineCategoryId: number;
    categoryNm: string;
  }

  export interface ListRequest {
    page: number;
    perPage: number;
  }
}
export default Magazine;
