import { usePostMessage } from 'hooks';
import { PostMessageService } from 'services';
import { ImageCrop } from 'types';

const useImgCrop = (service: PostMessageService) => {
  const { imgCrop } = usePostMessage(service);

  const openCropBase64 = async (options: Pick<ImageCrop.ImageCropRequest, 'width' | 'height'>) => {
    const { payload } = await imgCrop({ ...options, cropping: true, includeBase64: true });
    if (!payload.data) return null;

    return `data:${payload.mime};base64,${payload.data}`;
  };

  return { openCropBase64 };
};

export default useImgCrop;
