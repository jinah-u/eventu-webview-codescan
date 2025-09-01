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
    const app = await getItem('todayExpirePoint');
    const temp = app as string;
    console.log('checked days: ', app);
    return temp ? dayjs(temp).isToday() : false;
  };

  const checking = async () => {
    await setItem('todayExpirePoint', dayjs().toISOString());
  };

  const openExpirePointsModal = async (days: number) => {
    const check = await isChecked();
    if (check) {
      console.log('오늘 이미 확인했습니다.');
      return;
    }
    const res = await openAlert({
      title: [{ content: `${days}일 뒤 소멸 예정인 포인트가 있어요\n미리 확인하고 사용해보세요` }],
      description: [],
      btns: [{ btnType: 'primaryFilled', title: '지금 확인하기' }],
    });
    if (res === 'pressConfirm') {
      await checking();
      window.open('/mypage/point-history');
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
