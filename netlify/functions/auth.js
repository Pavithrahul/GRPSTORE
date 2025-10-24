const jwt = require('jsonwebtoken');
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const JWT_SECRET = process.env.JWT_SECRET;

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  try {
    const body = JSON.parse(event.body || '{}');
    const { username, password } = body;
    if (!username || !password) return { statusCode: 400, body: 'Missing credentials' };

    const { data: user, error } = await supabase
      .from('users')
      .select('id, username, password, phone, is_admin')
      .eq('username', username)
      .single();

    if (error || !user) return { statusCode: 401, body: 'Invalid credentials' };

    // Demo: comparing plaintext password from DB. Replace with hashed check in production.
    if (user.password !== password) return { statusCode: 401, body: 'Invalid credentials' };

    const token = jwt.sign(
      { id: user.id, username: user.username, isAdmin: !!user.is_admin },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ token, user: { id: user.id, username: user.username, isAdmin: !!user.is_admin, phone: user.phone } })
    };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: 'Server error' };
  }
};
