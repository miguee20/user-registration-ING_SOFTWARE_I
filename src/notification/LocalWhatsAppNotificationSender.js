import NotificationSender from './NotificationSender.js';

export default class LocalWhatsAppNotificationSender extends NotificationSender {
  constructor(serverUrl = 'http://localhost:3001/send') {
    super();
    this.serverUrl = serverUrl;
  }

  async send(userDto) {
    const payload = {
      to: userDto.phone || userDto.dpi || '',
      message: `Hola ${userDto.name}, tu id es ${userDto.id}`
    };

    // check health first
    try {
      const health = await fetch(this.serverUrl.replace('/send', '/health'));
      if (!health.ok) throw new Error('Local WhatsApp server not available');
    } catch (err) {
      throw new Error('Local WhatsApp server no está corriendo. Inicia tools/whatsapp-web-server y escanea el QR. Detalle: ' + String(err));
    }

    const res = await fetch(this.serverUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Local WhatsApp server error: ${res.status} ${text}`);
    }
    return res.json();
  }
}
