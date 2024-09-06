import Api from './api';

interface Tracking {
  cur?: string;
  to?: string;
  searchWord?: string;
  memberId?: number;
}

class TrackingService extends Api {
  constructor() {
    super(`${process.env.REACT_APP_TRACK_URL}`);
  }

  track(param: Tracking) {
    this.get('index.html', param);
  }
}

export default TrackingService;
