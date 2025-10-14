import NotificationSender from './NotificationSender.js';

export default class NoopNotificationSender extends NotificationSender {
  async send() {
    // intentionally do nothing
    return { ok: true };
  }
}
