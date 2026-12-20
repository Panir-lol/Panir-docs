# داکیومنت ساخت ربات پنیر (Panir.lol)

سایت مستندات فارسی توسعه‌ی ربات برای **Panir.lol**.

سایت کاملاً **ایستا (Static)** است: HTML + CSS + JS خالص، بدون بیلد و بدون وابستگی. فونت وزیرمتن و همه‌ی تصاویر لوکال هستند.

## صفحات

| فایل | صفحه |
|---|---|
| `index.html` | خانه |
| `start.html` | شروع به کار (معماری، آدرس‌های پایه، Snowflake) |
| `create-bot.html` | ساخت ربات (اپلیکیشن و توکن) |
| `auth.html` | احراز هویت و توکن |
| `messages.html` | پیام‌ها و امبدها |
| `gateway.html` | گیت‌وی و رویدادها |
| `rate-limits.html` | محدودیت نرخ |
| `examples.html` | مثال عملی (ربات Echo با Node.js و Python) |

## اجرای محلی

```bash
cd panir-docs
python3 -m http.server 3000
# یا هر سرور ایستای دیگر
```

## دیپلوی روی Cloudflare Pages

### روش ۱ — از طریق داشبورد (ساده‌ترین)

1. فایل‌ها را در یک مخزن GitHub/GitLab بگذار (کل پوشه‌ی `panir-docs`).
2. در [dash.cloudflare.com](https://dash.cloudflare.com) برو به **Workers & Pages → Create → Pages → Connect to Git**.
3. مخزن را انتخاب کن و در تنظیمات بیلد:
   - **Framework preset:** `None`
   - **Build command:** خالی بگذار (چیزی برای بیلد نیست)
   - **Build output directory:** `/`
4. **Save and Deploy** بزن — بعد از چند ثانیه سایت روی `*.pages.dev` آنلاین است.
5. اگر دامنه‌ی اختصاصی داری (مثلاً `docs.panir.lol`)، در تب **Custom domains** وصلش کن.

### روش ۲ — با Wrangler CLI

```bash
npm install -g wrangler
wrangler login

cd panir-docs
wrangler pages deploy . --project-name panir-docs
```

هر بار اجرای این دستور، نسخه‌ی جدید آپلود و پیش‌نمایشش آدرس می‌گیرد؛ برای انتشار مستقیم روی production:

```bash
wrangler pages deploy . --project-name panir-docs --branch main
```

### روش ۳ — Drag & Drop

در داشبورد Cloudflare: **Workers & Pages → Create → Pages → Upload assets** و کل پوشه‌ی `panir-docs` را بکش و رها کن. همین!

## نکته‌ها

- فایل `_headers` کش طولانی برای assetها و کش صفر برای HTML تنظیم کرده؛ بدون آن هم سایت کار می‌کند.
- هیچ متغیر محیطی و Secret لازم نیست — همه‌چیز ایستاست.
- برای **ربات** خودش به سرور دائمی (VPS و…) نیاز داری؛ Cloudflare Pages فقط برای این داکیومنت است (توضیح در صفحه‌ی مثال عملی).
- آدرس‌های پایه‌ی پنیر: REST `https://app.panir.lol/api/v1` · Gateway `wss://app.panir.lol/gateway` · مدیا `https://app.panir.lol/media`
