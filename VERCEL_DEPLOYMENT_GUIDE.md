# Vercel Deployment Guide — Nestiva

Nestiva is optimized for one-click deployment on **Vercel** using Turborepo monorepo build filtering.

---

## Method A: Deploy via Vercel CLI (Recommended)

Run the following command in your terminal inside `c:\Nestiva`:

```bash
npx vercel
```

### Prompt Answers for Vercel CLI:
1. **Set up and deploy `c:\Nestiva`?** → `y`
2. **Which scope do you want to deploy to?** → *Select your account*
3. **Link to existing project?** → `N`
4. **What's your project's name?** → `nestiva`
5. **In which directory is your code located?** → `./`
6. **Want to modify build settings?** → `y`
   - **Build Command**: `npx turbo run build --filter=@nestiva/web...`
   - **Output Directory**: `apps/web/.next`

---

## Method B: Deploy via Vercel GitHub Integration

1. Push your code to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Deploy Nestiva v1.0"
   git remote add origin https://github.com/YOUR_USERNAME/nestiva.git
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new) and import the `nestiva` repository.

3. Configure Project Settings:
   - **Framework Preset**: `Next.js`
   - **Root Directory**: `./` (or `apps/web`)
   - **Build Command**: `npx turbo run build --filter=@nestiva/web...`
   - **Output Directory**: `apps/web/.next`

---

## Environment Variables to Add on Vercel Dashboard

Add these key-value pairs in **Vercel Project Settings → Environment Variables**:

| Variable Name | Description |
| :--- | :--- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk Publishable Key |
| `CLERK_SECRET_KEY` | Clerk Secret Key |
| `DATABASE_URL` | PostgreSQL Database Connection String |
| `STRIPE_SECRET_KEY` | Stripe API Secret Key |
| `GEMINI_API_KEY` | Google Gemini 2.0 API Key |
