Deployment and setup notes

1) Install dependencies

Windows PowerShell (from project root `c:\Users\Admin\grp-store`):

```powershell
npm install
npm install @supabase/supabase-js axios jsonwebtoken react-router-dom
```

2) Supabase setup (free tier)
- Create a Supabase project at https://app.supabase.com
- In the SQL editor, run the provided SQL (create `users` and `orders` tables and insert demo data).

Example SQL:

```sql
create table users (
  id text primary key,
  username text unique,
  password text,
  phone text,
  is_admin boolean default false
);

create table orders (
  id text primary key,
  user_id text,
  items json,
  status text,
  created_at timestamptz default now(),
  updated_at timestamptz
);

insert into users (id, username, password, phone, is_admin) values
  ('user-1','pavithra','password123','918056645757', true),
  ('user-2','customer1','pass','919000000000', false);

insert into orders (id, user_id, items, status) values
  ('order-1','user-2', '[{"name":"Sample item","qty":1}]', 'placed');
```

3) Netlify setup
- In Netlify site settings, add Environment Variables:
  - SUPABASE_URL = https://<your-project>.supabase.co
  - SUPABASE_SERVICE_ROLE_KEY = <service_role_key>
  - JWT_SECRET = <strong-secret>
  - WHATSAPP_TOKEN = <Meta WhatsApp Cloud token>
  - WHATSAPP_PHONE_NUMBER_ID = <phone-number-id>

4) Local testing with Netlify CLI

```powershell
npm install -g netlify-cli
netlify dev
```

5) Notes
- The demo uses plaintext passwords for simplicity. Use hashed passwords or Supabase Auth for production.
- Netlify Functions are server-side: keep service role keys and secrets in Netlify env vars only.
- WhatsApp Cloud API requires configuration on Meta and recipient approval in some cases.
