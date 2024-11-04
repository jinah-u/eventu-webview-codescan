import usePointQuery from '../queries/usePointQuery';
import { useAppStorage, useModal } from './index';
import { PostMessageService } from '../services';
import dayjs from 'dayjs';
import { useCustomNavigate } from './useCustomNavigate';

const useExpirePoint = (enabled: boolean) => {
  const service = new PostMessageService();
  const { openAlert } = useModal(service);
  const { useCheckExpirePointsQuery } = usePointQuery();
  const { data, isSuccess } = useCheckExpirePointsQuery(enabled);
  const { getItem, setItem } = useAppStorage();
  const navigate = useCustomNavigate();

  const isChecked = async () => {
    const app = await getItem('isFirstVisit');
    const temp = app as string;
    return dayjs(temp).isToday();
  };

  const checking = async () => {
    await setItem('isFirstVisit', dayjs().toISOString());
  };

  const openExpirePointsModal = async (days: number) => {
    if (await isChecked()) return;
    const res = await openAlert({
      title: [{ content: `적립한 포인트가 ${days}일 뒤에 소멸할 예정이에요!` }],
      description: [],
      btns: [{ btnType: 'primaryFilled', title: '지금 확인하기' }],
    });
    if (res === 'pressConfirm') {
      await checking();
      navigate('/mypage/point-history');
    }
  };

  return {
    query: data,
    querySuccess: isSuccess,
    isChecked,
    checking,
    openExpirePointsModal,
  };
};
export default useExpirePoint;
