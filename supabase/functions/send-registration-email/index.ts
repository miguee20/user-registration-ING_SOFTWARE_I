import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
serve(async (req)=>{
  // cors config
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-client-info, apikey',
        'Access-Control-Max-Age': '86400'
      }
    });
  }
  try {
    const body = await req.json().catch(()=>null);
    const { to, name, id } = body ?? {};
    if (!to || !name) {
      return new Response(JSON.stringify({
        error: 'Missing fields: to or name'
      }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }
    // read on env (supabase)
    const SERVICE_ID = Deno.env.get('EMAILJS_SERVICE_ID');
    const TEMPLATE_ID = Deno.env.get('EMAILJS_TEMPLATE_ID');
    const PUBLIC_KEY = Deno.env.get('EMAILJS_PUBLIC_KEY');
    const PRIVATE_KEY = Deno.env.get('EMAILJS_PRIVATE_KEY');
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      return new Response(JSON.stringify({
        error: 'EmailJS configuration missing'
      }), {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }
    // payload for emailjs
    const payload = {
      service_id: SERVICE_ID,
      template_id: TEMPLATE_ID,
      user_id: PUBLIC_KEY,
      template_params: {
        to_email: to,
        user_name: name,
        user_id: id ?? '',
        from_name: 'Your App Team'
      }
    };
    // accessToken only with private key
    if (PRIVATE_KEY) payload.accessToken = PRIVATE_KEY;
    // debug log in case fails
    console.log('Sending email payload (no keys):', {
      service_id: payload.service_id,
      template_id: payload.template_id,
      has_accessToken: !!payload.accessToken
    });
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const text = await res.text();
    console.log('EmailJS status:', res.status, 'body:', text);
    if (!res.ok) {
      return new Response(JSON.stringify({
        error: 'EmailJS error',
        status: res.status,
        body: text
      }), {
        status: 502,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        }
      });
    }
    return new Response(JSON.stringify({
      ok: true,
      message: 'Email sent'
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  } catch (err) {
    console.error('Unhandled error in function:', err);
    return new Response(JSON.stringify({
      error: 'internal error',
      details: String(err)
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      }
    });
  }
});
