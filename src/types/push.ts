namespace Push {
  export type PushType =
    | 'benefit'
    | 'point'
    | 'event_u_news'
    | 'monthly_event_winner'
    | 'interest_event'
    | 'interest_keyword'
    | 'write_event_count'
    | 'none';
  type SendType = 'token' | 'topic';
  type PushClassification = 'app' | 'marketing' | 'none';
  export type NotificationClassification = 'interest' | 'news';
  export type NotificationType = 'new' | 'winner' | 'endline' | 'benefit' | 'notify' | 'event';
  type PushMessageType = 'group' | 'individual' | 'data';
  type MessageGroupType = 'interest_keyword' | 'event_winners' | 'expire_event' | string;
  export interface Notifee {
    /**
     * A unique identifier for your notification.
     *
     * Notifications with the same ID will be created as the same instance, allowing you to update
     * a notification which already exists on the device.
     *
     * Defaults to a random string if not provided.
     */
    id?: string;

    /**
     * The notification title which appears above the body text.
     */
    title?: string | undefined;

    /**
     * The notification subtitle, which appears on a new line below/next the title.
     */
    subtitle?: string | undefined;

    /**
     * The main body content of a notification.
     */
    body?: string | undefined;

    /**
     * Additional data to store on the notification.
     *
     * Data can be used to provide additional context to your notification which can be retrieved
     * at a later point in time (e.g. via an event).
     */
    data?: PushData;
  }
  export interface PushData {
    pushId: number;
    pushMessageType: PushMessageType;
    messageGroupType: MessageGroupType;
    sendType: SendType;
    pushClassification: PushClassification;
    pushType: PushType;
    notificationClassification: NotificationClassification;
    notificationType: NotificationType;
    title: string;
    subtitle?: string;
    body?: string;
    registerDtm?: string;
    notificationIconUrl?: string;
    notificationBannerImgUrl?: string;
    keyword?: string;
    pageMoveUrl?: string;
    deliveredDtm?: string;
    readDtm?: string;
  }
}
export default Push;
