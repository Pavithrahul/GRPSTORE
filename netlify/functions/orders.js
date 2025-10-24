const jwt = require('jsonwebtoken');
const { createClient } = require('@supabase/supabase-js');
const sendWhatsApp = require('./sendWhatsApp');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const JWT_SECRET = process.env.JWT_SECRET;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

function getUserFromEvent(event) {
  const auth = event.headers.authorization || event.headers.Authorization;
  if (!auth) return null;
  const token = auth.split(' ')[1];
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

exports.handler = async function (event) {
  const user = getUserFromEvent(event);
  if (!user) return { statusCode: 401, body: 'Unauthorized' };

  try {
    if (event.httpMethod === 'GET') {
      if (user.isAdmin) {
        const { data, error } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        return { statusCode: 200, body: JSON.stringify(data) };
      } else {
        const { data, error } = await supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
        if (error) throw error;
        return { statusCode: 200, body: JSON.stringify(data) };
      }
    }

    if (event.httpMethod === 'PATCH') {
      const body = JSON.parse(event.body || '{}');
      const { id, status } = body;
      if (!id || !status) return { statusCode: 400, body: 'Missing id or status' };

      // fetch order
      const { data: order, error: fetchErr } = await supabase.from('orders').select('*').eq('id', id).single();
      if (fetchErr || !order) return { statusCode: 404, body: 'Order not found' };

      if (order.user_id !== user.id && !user.isAdmin) return { statusCode: 403, body: 'Forbidden' };

      const { data: updated, error: updErr } = await supabase
        .from('orders')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (updErr) throw updErr;

      // notify user via WhatsApp if phone available
      try {
        const { data: udata, error: uerr } = await supabase.from('users').select('phone').eq('id', order.user_id).single();
        if (!uerr && udata && udata.phone) {
          const msg = `Your order #${id} status is now: ${status}`;
          await sendWhatsApp(udata.phone, msg);
        }
      } catch (notifyErr) {
        console.error('notify error', notifyErr);
      }

      return { statusCode: 200, body: JSON.stringify(updated) };
    }

    return { statusCode: 405, body: 'Method Not Allowed' };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: 'Server error' };
  }
};
