# WebCraft HR 🇭🇷

A high-converting, bilingual (Croatian/English) website for a web design business targeting restaurants, apartments, cafés, and local businesses in Croatia.

**Tech stack:** Next.js 14 · Tailwind CSS · Resend · TypeScript

**How leads work:** Visitor submits form → Resend emails you their full details → they get an auto-reply confirmation.

---

## 🚀 Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/webcraft-hr.git
cd webcraft-hr
npm install
cp .env.example .env.local   # fill in RESEND_API_KEY + NOTIFY_EMAIL
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📧 Resend Setup (5 minutes, free)

### 1. Create account
Sign up at [resend.com](https://resend.com) — free tier is 3,000 emails/month.

### 2. Get API key
Resend dashboard → **API Keys** → **Create API Key** → copy it.

### 3. Fill in `.env.local`
```
RESEND_API_KEY=re_your_key_here
NOTIFY_EMAIL=your@email.com
```

### 4. (Production) Verify your domain
Resend → **Domains** → **Add Domain** → add `webcraft.hr` → add the 3 DNS records at your registrar → verified in ~5 minutes.

Once verified, the `from:` in `app/api/contact/route.ts` should be `noreply@webcraft.hr`.
For local testing, use `onboarding@resend.dev` as the sender.

---

## What emails look like

**You receive:**
- Name, business, email, message
- Source (contact form or exit popup)
- Croatian timestamp
- "Reply now →" button pre-addressed to the client

**Client receives:**
- Friendly confirmation in Croatian
- What happens next (3 steps)
- Your WhatsApp link for faster contact

---

## ☁️ Deploy to Vercel

### 1. Push to GitHub
```bash
git init && git add . && git commit -m "Initial commit"
git remote add origin https://github.com/YOUR/webcraft-hr.git
git push -u origin main
```

### 2. Import on Vercel
[vercel.com](https://vercel.com) → **New Project** → import repo → **Deploy**

### 3. Add env vars
Vercel → **Settings → Environment Variables**

| Key | Value |
|-----|-------|
| `RESEND_API_KEY` | `re_...` |
| `NOTIFY_EMAIL` | `info@webcraft.hr` |

### 4. Add custom domain
Vercel → **Settings → Domains** → add `webcraft.hr` → follow DNS instructions.
SSL is automatic.

---

## 🔧 Before Going Live — Checklist

- [ ] Replace all `385XXXXXXXXX` with your real WhatsApp number (files: `WhatsAppButton.tsx`, `Contact.tsx`, `Footer.tsx`, `app/api/contact/route.ts`)
- [ ] Replace `info@webcraft.hr` with your email in `Footer.tsx` and `.env.local`
- [ ] Change `from:` in `app/api/contact/route.ts` to `noreply@yourdomain.hr` after verifying domain in Resend
- [ ] Update SEO title/description in `app/layout.tsx`
- [ ] Swap placeholder testimonials with real ones in `lib/translations.ts`
- [ ] Adjust prices in `lib/translations.ts` → `pricing.plans`

---

## 📁 Project Structure

```
webcraft-hr/
├── app/
│   ├── api/contact/route.ts   ← Resend email logic (YOU EDIT THIS)
│   ├── globals.css
│   ├── layout.tsx             ← SEO metadata
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Ticker.tsx
│   ├── Benefits.tsx
│   ├── Services.tsx
│   ├── BeforeAfter.tsx
│   ├── Industries.tsx
│   ├── Pricing.tsx
│   ├── Testimonials.tsx
│   ├── Contact.tsx            ← Lead form
│   ├── Footer.tsx
│   ├── WhatsAppButton.tsx     ← Floating WhatsApp
│   ├── StickyCTA.tsx          ← Mobile sticky bar
│   └── ExitIntent.tsx         ← Exit popup
├── lib/
│   └── translations.ts        ← ALL copy in HR + EN
├── .env.example
├── package.json
└── tailwind.config.js
```

---

## 💡 Conversion Features

| Feature | Impact |
|---------|--------|
| Exit-intent popup | Recovers ~10% of bouncing visitors |
| WhatsApp floating button | Croatian businesses respond well to WhatsApp leads |
| Social proof ticker | Builds trust in the first 3 seconds |
| Sticky mobile CTA | Always-visible on phones = more taps |
| "Free preview" CTA | Low commitment ask = more submissions |
| Auto-reply to client | Looks professional, reduces anxiety, fewer ghost inquiries |
