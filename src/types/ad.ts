import { PLACEMENT_CD } from 'constants/ad';
import { valueOf } from './util';

export namespace Ad {
  export type Event = {
    type: 'impression' | 'click';
    bannerId: number;
  };

  export type LogEventRequest = {
    impressions: number[];
    clicks: number[];
  };

  export type PlacementCd = valueOf<typeof PLACEMENT_CD>;

  type Placement = {
    isSsp: boolean;
    placementCd: PlacementCd;
    standardSize: string;
    adpopcornAosPlacementId: string;
    adpopcornIosPlacementId: string;
  };

  type Banner = {
    bannerId: number;
    bannerNm: string;
    bannerImgUrl: string;
    linkUrl: string;
  };

  export type Response = {
    placement: Placement;
    banner: Banner | null;
  };
}
