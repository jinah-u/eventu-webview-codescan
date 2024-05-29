export type NotificationType = 'interest' | 'news';
export type FCMType = 'individual' | 'subject';
export type PushType = 'push' | 'normal';
export type PushCategory = 'other' | 'winner' | 'event' | 'benefit' | 'write' | 'keyword' | 'none';
export type NotificationTopicType = 'notice' | 'luckyPrize' | 'magazine' | 'monthPrize' | string;
export interface FcmMessageData {
  notificationId: string;
  notificationType: NotificationType;
  pushType: PushType;
  pushCategory: PushCategory;
  fcmType: FCMType;
  title: string;
  subtitle: string;
  summary: string;
  body: string;
  imageUrl: string;
  link: string;
  registDtm: string;
}
export interface StorageNotification extends FcmMessageData {
  deliveredDtm: string;
  readDtm: string;
}
export interface NotificationState {
  notifications: StorageNotification[];
}
export interface NotificationAction {}
