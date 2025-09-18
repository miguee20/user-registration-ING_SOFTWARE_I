import NotificationSender from './NotificationSender.js';
import { supabase } from '../lib/supabaseClient.js';

export default class EmailNotificationSender extends NotificationSender {
  constructor(functionName = 'send-registration-email') {
    super();
    this.functionName = functionName;
  }

  async send(userDto) {
    const payload = {
      to: userDto.email,
      name: userDto.name,
      id: userDto.id
    };

    const res = await supabase.functions.invoke(this.functionName, {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    if (res.error) {
      throw new Error(res.error.message || 'Notification function failed');
    }
    return res;
  }
}
