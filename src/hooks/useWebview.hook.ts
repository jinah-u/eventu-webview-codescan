import { PostMessageService } from 'services';

const useWebView = () => {
  /* 메시지 서비스 인스턴스 생성 */
  const postMessageService = new PostMessageService();
  return { message: postMessageService };
};
export default useWebView;
