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
  displayStartDtm: dayjs | number | undefined;
  displayEndDtm: dayjs | number | undefined;
  deleteYn: 'Y' | 'N';
  categoryDisplayYn: 'Y' | 'N';
  registerDtm: dayjs | number;
  registerMemberId: number;
  updateDtm: dayjs | number | undefined;
  updateMemberId: number | undefined;
}

export interface MagazineListRequest {
  displayYnDate?: dayjs | undefined;
  page: number;
  perPage: number;
}
