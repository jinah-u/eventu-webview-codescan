import dayjs from 'dayjs';

export interface MagazineItem {
  magazineId: number;
  magazineCategoryId: number;
  categoryNm: string;
  magazineNm: string;
  thumbnailImgUrl: string;
  imageUrl: string;
  keywordId1: number;
  keywordNm1: string;
  keywordImgUrl1: string;
  keywordId2: number;
  keywordNm2: string;
  keywordImgUrl2: string;
  keywordId3: number;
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

export interface MagazineCategory {
  magazineCategoryId: number;
  categoryNm: string;
}

export interface MagazineListRequest {
  page: number;
  perPage: number;
}
