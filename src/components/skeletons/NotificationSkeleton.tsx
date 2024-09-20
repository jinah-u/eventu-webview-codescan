import { SkeletonContainer } from './skeletons.style';
import NotificationSkeletonItem from './NotificationSkeletonItem';

const NotificationSkeleton = () => {
  return (
    <SkeletonContainer style={{ padding: '0 20px' }}>
      {Array.from(new Array(10)).map(() => (
        <NotificationSkeletonItem />
      ))}
    </SkeletonContainer>
  );
};
export default NotificationSkeleton;
