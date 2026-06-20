# PHOENIX EDUCATION

Premium full-stack medical admission counselling website for MBBS India, MBBS Russia, NEET counselling, lead capture, admin dashboard, and student dashboard.

## Run

```bash
npm install
npm run dev
```

The SQLite database is created automatically in `.data/phoenix.sqlite` with sample services, colleges, blogs, testimonials, FAQs, and demo users.

## Demo Logins

- Admin: `admin@phoenixeducation.in` / `Phoenix@123`
- Student: `student@example.com` / `Student@123`

Update the phone and WhatsApp number in `src/lib/config.ts`.

## Render Temporary Deploy

Create a Render Web Service from this repo:

- Runtime: Node
- Build command: `npm ci && npm run build`
- Start command: `npm run start -- -p $PORT`
- Instance type: Free is fine for a temporary customer preview

This repo also includes `render.yaml` for Render Blueprint deployment.
