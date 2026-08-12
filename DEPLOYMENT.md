# Production Deployment Guide

## Netlify Deployment

### Prerequisites
- GitHub repository pushed to main branch
- PostgreSQL database created
- Environment variables prepared

### Step 1: Connect Repository

1. Go to [Netlify Dashboard](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Select **GitHub** → Authorize → Select `attaheel-academy` repository
4. Choose branch: **main**

### Step 2: Build Configuration

Netlify should auto-detect Next.js. If not, set:

**Build Command:**
```bash
npm run build
```

**Publish Directory:**
```
.next/standalone
```

**Node Version:** 18+ (recommended: 20+)

### Step 3: Environment Variables

In Netlify Dashboard → **Site settings** → **Build & deploy** → **Environment**

Add these variables:

```
DATABASE_URL=postgresql://user:password@host:5432/attaheel_prod
JWT_SECRET=your-production-jwt-secret-here
NODE_ENV=production
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
ADMIN_EMAIL=admin@attaheelacademy.com
```

### Step 4: Build Hooks (Optional)

Create a build hook to run Prisma migrations before each deploy:

1. **Site settings** → **Build & deploy** → **Build hooks**
2. Create new hook: `npm run db:push`
3. This runs before build command

Or manually run after deployment:

```bash
# In Netlify Functions or via SSH
npm run db:push
```

### Step 5: Deploy

Push to main branch:

```bash
git add .
git commit -m "Production deployment"
git push origin main
```

Netlify automatically builds and deploys.

### Step 6: Verify Production

1. Check build logs in Netlify dashboard
2. Test registration: `https://your-domain.netlify.app/register`
3. Test login: `https://your-domain.netlify.app/login`
4. Verify API calls work
5. Check browser DevTools → **Application** → **Cookies** for `attaheel_token` (HttpOnly + Secure)

---

## Database Setup

### PostgreSQL Hosting Options

#### Option A: Neon (Recommended for Netlify)

1. Go to [neon.tech](https://neon.tech)
2. Sign up and create a project
3. Copy connection string
4. Set as `DATABASE_URL` in Netlify

#### Option B: Railway

1. Go to [railway.app](https://railway.app)
2. Create PostgreSQL database
3. Copy connection string
4. Set as `DATABASE_URL` in Netlify

#### Option C: AWS RDS

1. Create RDS instance
2. Security group allows Netlify IPs
3. Copy connection string
4. Set as `DATABASE_URL` in Netlify

### Create Tables

After pushing to main:

```bash
# Option 1: Via Netlify build hook
# (Automatic if configured)

# Option 2: Manual via Netlify CLI
netlify functions:invoke db-migrate

# Option 3: SSH access (if available)
npm run db:push
```

Verify tables created:

```bash
# Connect to database and run:
\dt  # List tables
```

---

## Email Configuration (Optional)

### Gmail Setup

1. Enable 2-Factor Authentication
2. Create App Password: https://myaccount.google.com/apppasswords
3. Set SMTP credentials:

```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=generated-app-password
```

### SendGrid Setup

1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Create API key
3. Update code to use SendGrid API

### If Email Not Configured

Registration data logs to console instead. Fully functional without SMTP.

---

## Monitoring & Debugging

### View Logs

Netlify Dashboard → **Logs**

```bash
# Or local testing
npm run dev
```

### Database Logs

Check query logs:

```typescript
// src/lib/db.ts
new PrismaClient({
  log: ['query', 'error', 'warn']  // See all queries
})
```

### Check Authentication

Test via:

```bash
# Test /api/auth/me with token from login
curl https://your-domain.netlify.app/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

---

## Performance Optimization

### Enable Caching

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next/standalone"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200

[[headers]]
  for = "/api/auth/*"
  [headers.values]
    "Cache-Control" = "no-cache, no-store, must-revalidate"
```

### Database Connection Pooling

Add to `DATABASE_URL`:

```
postgresql://user:password@host:5432/db?schema=public
```

For Neon, use connection pooling:

```
postgresql://user:password@host:5432/db?schema=public&pool=true&pool_size=10
```

---

## Security Checklist

- [ ] HTTPS enabled (automatic on Netlify)
- [ ] JWT_SECRET is strong (32+ characters)
- [ ] DATABASE_URL not hardcoded
- [ ] SMTP credentials not committed
- [ ] Error messages don't leak sensitive data
- [ ] Authentication required for protected routes
- [ ] CORS configured if needed
- [ ] Rate limiting considered for login/register
- [ ] Regular backups of PostgreSQL database
- [ ] Monitor for suspicious activity

---

## Troubleshooting Deployment

### Build Fails: "Cannot find module"

```bash
npm install
npm run db:generate
npm run build
```

### Database Connection Times Out

- Check PostgreSQL is accessible from Netlify IP
- Verify security groups/firewall rules
- Check connection string format
- Increase connection timeout

### Cookies Not Working

- Ensure HTTPS (automatic on Netlify)
- Check `NODE_ENV=production`
- Verify cookie domain matches (should be automatic)

### Prisma Migrations Fail

```bash
# Prisma can't connect, but app might work
# If needed, reset and re-migrate:
# npm run db:reset
```

---

## Rollback Plan

If deployment has issues:

1. Netlify Dashboard → **Deploys**
2. Find last working deploy
3. Click **...** → **Publish this deploy**

Or revert Git:

```bash
git revert HEAD
git push origin main
```

---

## Manual Database Backup

```bash
# Backup current state
pg_dump your_database > backup.sql

# Restore from backup
psql your_database < backup.sql
```

---

## Next Steps

1. ✅ Create PostgreSQL database
2. ✅ Connect repository to Netlify
3. ✅ Set environment variables
4. ✅ Deploy to main branch
5. ✅ Verify production authentication
6. ✅ Monitor logs and performance
7. ✅ Set up monitoring/alerts (optional)

