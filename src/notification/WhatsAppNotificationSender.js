import NotificationSender from './NotificationSender.js';
import { supabase } from '../lib/supabaseClient.js';

export default class WhatsAppNotificationSender extends NotificationSender {
  constructor(functionName = 'send-registration-whatsapp') {
    super();
    this.functionName = functionName;
  }

  async send(userDto) {
    const payload = {
      to: userDto.phone || userDto.dpi || '',
      name: userDto.name,
      id: userDto.id
    };

    let res;
    try {
      console.log('[WhatsAppNotification] invoking function', this.functionName, 'payload:', payload);
      res = await supabase.functions.invoke(this.functionName, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      console.log('[WhatsAppNotification] function invoke result', res);
    } catch (err) {
      throw new Error(`Failed to send a request to the Edge Function: ${String(err)}`);
    }

    if (res.error) {
      throw new Error(res.error.message || 'WhatsApp notification function failed');
    }
    return res;
  }
}
