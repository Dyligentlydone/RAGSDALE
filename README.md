# Ragsdale Design Website

Modern Next.js site for Ragsdale Design with products, quote requests, and file uploads.

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Environment Variables

Create a `.env.local` (and in Railway set the same vars):

```
# Email (required)
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=quotes@ragsdaledesign.com
QUOTE_TO=info@ragsdaledesign.com

# File uploads (optional but recommended for large files)
S3_BUCKET=
S3_REGION=us-east-1
S3_ENDPOINT=
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
S3_PUBLIC_BASE_URL=
```

### Notes
- The quote form emails `QUOTE_TO` and sets Reply-To to the customer email.
- If S3 variables are configured, uploads are stored in `quotes/` and the email includes a download link.
- For large files, consider using S3/R2 with a public download URL.

## Deploy on Railway

1. Connect this GitHub repo in Railway.
2. Add the environment variables above.
3. Deploy from main.
