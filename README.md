# Education Hub Chhattisgarh

Production-ready coaching institute website with admin portal.

## Deploy on Vercel (No npm errors)

### 1. Push to GitHub
```bash
cd education-hub-chhattisgarh
git init
git add .
git commit -m "Initial commit"
```

### 2. Vercel Environment Variables
| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Neon PostgreSQL connection string |
| `JWT_SECRET` | Long random string (32+ chars) |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Your Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Your Cloudinary API secret |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.vercel.app` |
| `OPENAI_API_KEY` | Optional — for AI generator |

### 3. After first deploy — seed database
```bash
npx prisma db push
npm run db:seed
```

### 4. Admin Login
- URL: `/admin/login`
- Username: `eduhubcg40`
- Password: `EdUHubcg5138`

## Local Development
```bash
npm install
cp .env.example .env.local
# Fill in env vars
npx prisma db push
npm run db:seed
npm run dev
```

## Upload Logo & Building Photos
Admin → Settings → paste Cloudinary URLs for logo/hero images.

Or replace files in `/public/logo.svg` and `/public/building-*.svg`.

## Contact
Phone/WhatsApp: **9098888246** | Instagram: **@education_hub_korba_bsp_janjgi**
