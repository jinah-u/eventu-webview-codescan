import { useEffect, useState } from 'react';
import useModal from './useModal.hook';
import { PostMessageService } from 'services';
import useAppStorage from './useAppStorage.hook';

// TODO: Implement useWebview hook, post message to RN
const useWebView = () => {
  /* 메시지 서비스 인스턴스 생성 */
  const postMessageService = new PostMessageService();
  /* 모달 훅 */
  const modal = useModal(postMessageService);
  /* app storage 훅 */
  const storage = useAppStorage(postMessageService);

  return { message: postMessageService, modal, storage };
};
export default useWebView;
