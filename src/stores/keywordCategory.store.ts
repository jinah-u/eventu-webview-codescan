import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface KeywordCategoryAction {}
export interface KeywordCategoryState {
  categories: {
    keywordCategoryId: number;
    keywordCategoryNm: string;
    displayOrder: number;
  }[];
}
const keywordCategoryStore = create<KeywordCategoryState & KeywordCategoryAction>()(
  devtools(
    persist(
      set => ({
        categories: [
          { keywordCategoryId: 2, keywordCategoryNm: '카페', displayOrder: 10 },
          { keywordCategoryId: 3, keywordCategoryNm: '식품', displayOrder: 9 },
          { keywordCategoryId: 4, keywordCategoryNm: '상품권', displayOrder: 8 },
          { keywordCategoryId: 5, keywordCategoryNm: '편의점', displayOrder: 7 },
          { keywordCategoryId: 6, keywordCategoryNm: '문화', displayOrder: 6 },
          { keywordCategoryId: 7, keywordCategoryNm: '테크/가전', displayOrder: 5 },
          { keywordCategoryId: 8, keywordCategoryNm: '패션/뷰티', displayOrder: 4 },
          { keywordCategoryId: 9, keywordCategoryNm: '여행/숙박', displayOrder: 3 },
          { keywordCategoryId: 1, keywordCategoryNm: '기타', displayOrder: 1 },
        ],
      }),
      { name: 'keyword-category' },
    ),
  ),
);
export default keywordCategoryStore;
