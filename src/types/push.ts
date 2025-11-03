namespace Push {
  export type Category = 'all' | 'benefit' | 'event' | 'interest' | 'news';
  export type PushType = 'information' | 'marketing' | 'none';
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
    data?: PushSendData;
  }
  export interface PushSendData {
    sendId?: number;
    taskId?: number;
    category: Category;
    title?: string;
    body?: string;
    pageMoveUrl?: string;
    pushType: PushType;
    notificationIconUrl?: string;
    notificationBannerImgUrl?: string;
    registerDtm?: string;
    readDtm?: string;
  }
}
export default Push;
