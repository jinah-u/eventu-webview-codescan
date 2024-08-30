import Api from './api';

interface Tracking {
  cur?: string;
  to?: string;
  searchWord?: string;
  member_id?: number;
}

class TrackingService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_TRACK_URL}`);
  }

  track(param: Tracking) {
    return this.get('index.html', param);
  }
}

export default TrackingService;
