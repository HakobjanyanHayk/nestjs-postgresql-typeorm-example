// eslint-disable-next-line check-file/folder-naming-convention
import { Notification } from 'firebase-admin/lib/messaging/messaging-api';

export class MulticastMessageDto {
  tokens: string[];

  notification: Notification;

  badge?: number;

  data?: Record<string, string>;
}
