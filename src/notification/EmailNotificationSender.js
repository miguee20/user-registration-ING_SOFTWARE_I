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
    let res;
    try {
      console.log('[Notification] invoking function', this.functionName, 'payload:', payload);
      res = await supabase.functions.invoke(this.functionName, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      console.log('[Notification] function invoke result', res);
    } catch (err) {
      // network or client error
      throw new Error(`Failed to send a request to the Edge Function: ${String(err)}`);
    }

    if (res.error) {
      // supabase client returns { error } on failures
      throw new Error(res.error.message || 'Notification function failed');
    }
    return res;
  }
  }
}
