# At Taheel Academy: Project Handover

Snapshot: 1 January 2027 (launch day). This was compiled from code and terminal output shared during development, not from a fresh read of the repository. **If this file and the code disagree, trust the code.**

## 1. What it is

A website selling and running an online Arabic grammar course (Ilmus Sarf) for Bangla-speaking students. Instructor: Ustaz Fayez Bin Mahmud (Lecturer, IIUC). There is no payment gateway: students send money by bKash and the instructor approves each payment by hand.

| Plan | Fee | Duration |
| --- | --- | --- |
| Madrasha background | 3,900 BDT | 4-5 months |
| General background | 5,300 BDT | 6-7 months |

bKash (personal) and WhatsApp: `01310787139`.

## 2. Where it lives

- Local folder (Windows, PowerShell): `D:\attaheel-academy`
- GitHub: `mahmudulhoquesharif2-stack/attaheel-academy`, working branch `cleanup` (also Netlify's production branch). `main` is old.
- Live site: https://at-taheel-academy.netlify.app/
- Database: Supabase PostgreSQL (Singapore)

## 3. Technology

| Part | Tool |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React, TypeScript |
| Styling | Tailwind CSS 4 plus override files `neu.css` (landing) and `neu-app.css` (rest) |
| State | Zustand (`auth-store`, `nav-store`, language store) |
| Database access | Prisma 6 |
| Login | JWT (7 days) and bcryptjs |
| Email | nodemailer with Gmail SMTP |
| Icons | lucide-react |
| Hosting | Netlify (`netlify.toml`, Node 22) |

The build skips type checking, so a successful build does not prove the types are correct.

## 4. Structure

```
prisma/schema.prisma          database models
scripts/                      create-instructor.mjs, reset-password.mjs
src/app/page.tsx              chooses landing page or a dashboard
src/app/layout.tsx            metadata, global styles, loader
src/app/api/                  server routes
src/app/reset-password/       email code password reset
src/app/refund/               refund policy page
src/components/landing/       navbar, hero, sarf-demo, pricing, qualification, faq, payment, footer
src/components/student/       dashboard, course-cards, pending-page, auth-dialogs, tabs
src/components/instructor/    instructor-dashboard, sms-match
src/components/recordings.tsx recorded classes (both roles)
src/components/global-loader.tsx
src/lib/                      auth, middleware, db, payment-input, sms-match, i18n
public/                       logo.png, instructor.jpg
```

## 5. Data models

- **User:** email (unique), name, password hash, `role` (student / instructor / admin), phone, optional profile fields, `paymentStatus` (none / pending / approved / rejected), `isActive`.
- **Payment:** user, amount, transactionId (TrxID), senderNumber, status, plan, reviewer and review time.
- **ZoomClass**, **Recording** (title, YouTube videoId), **Event**, **Announcement**, **Notification**, **LearningEvent**, **LoginAttempt** (email, count, startedAt).

Email password reset may have added fields or a model; check the schema.

## 6. Logic

**Sign-up:** name, email, password, mobile. The student goes straight to a free dashboard with two course cards.

**Payment:**
1. Student presses Buy now, sends money on bKash, then submits TrxID and sender number.
2. The server sets the amount from the plan, not from the browser.
3. A TrxID cannot be reused unless the earlier payment was rejected (checked in a serializable transaction).
4. Status becomes `pending`. The student can also message WhatsApp with their details.

**Approval:** the instructor pastes bKash "You have received Tk..." SMS messages. The browser parses them (they are not saved) and matches TrxID, amount and sender: green means all match, yellow means a mismatch, red means no request. The instructor still presses approve. Only SMS from the instructor's own phone should be trusted.

**Access:** `/api/zoom` and `/api/recordings` read the database each time and return links only to the instructor or an approved, active student.

**Login safety:** 5 attempts per email in 15 minutes.

**Password reset:** emailed code at `/reset-password` (needs `SMTP_USER` and `SMTP_PASS`). The older live version opens WhatsApp instead, and the instructor resets with the script.

**Recorded classes:** the instructor adds an unlisted YouTube link; it appears under Zoom Classes (instructor) and Live Classes (student).

**Languages:** English (default), Bangla, Arabic (right to left). The choice is stored in the browser. Text is in `lib/i18n/translations.ts`, with some strings written inside components.

**Rendering:** logged-out visitors get the landing page without a loading screen.

## 6a. API routes

| Route | Purpose | Who |
| --- | --- | --- |
| `/api/auth/register`, `login`, `logout`, `me` | account and session | public / signed in |
| `/api/payments` | POST submits a payment; GET lists all | student; instructor |
| `/api/payments/[id]` | approve or reject, adds a notification | instructor |
| `/api/users`, `/api/users/[id]` | list; view or edit profile | instructor; owner or instructor |
| `/api/zoom`, `/api/zoom/[id]` | live classes | approved students read; instructor manages |
| `/api/recordings`, `/api/recordings/[id]` | recorded classes | approved students read; instructor manages |
| `/api/announcements`, `/api/events`, `/api/learning`, `/api/notifications` | dashboard content | signed in (code not fully reviewed) |

The email reset routes are not listed because I have not seen that code.

## 6b. Screens

- **Landing:** hero, root-word demo, fees, entry requirements, FAQ, how to pay, footer. A sticky Join button on phones.
- **Student tabs:** Profile, Calendar, Live Classes (with recordings), Announcements, Learning History. Course cards show above every tab until approved.
- **Instructor tabs:** Students, Payments (with SMS matching), Calendar, Zoom Classes (with recordings), Announcements, Settings.

SMS format the matcher reads:
`You have received Tk <amount> from <number>. Fee Tk 0.00. Balance Tk <balance>. TrxID <id> at <dd/mm/yyyy hh:mm>`

## 6c. Known weak points (from desktop screenshots, 29 December)

- No syllabus, reviews, sample lesson or batch date, so trust is low.
- Course cards repeat on every student tab.
- Failed actions in the instructor dashboard show no message.
- The SMS box is in Bangla inside an English panel.
- Social link preview has not been confirmed after the address fix.
- Phone screens have not been reviewed.

## 7. Design

Lavender background (`#e7e7f7`), navy text (`#1e1b3a`), indigo-violet buttons (`#6d5ae6` to `#4330b8`), soft neumorphic shadows. It is layered over an older dark theme with `!important` CSS, so class names in components (mint, gold, white text) do not show the real colours. CSS specificity needs care.

## 8. Refund policy (owner's rule)

Full refund before classes start and within 3 days after they start. No refund after that (this last line was assumed; confirm it). Requests go to WhatsApp.

## 9. Commands

```powershell
cd D:\attaheel-academy
npx.cmd next dev -p 3000                        # run locally
npx.cmd prisma db push                          # apply schema changes
npx.cmd next build                              # check the build
node --env-file=.env scripts/reset-password.mjs # reset a student password
```

Local development uses the real database, so test with fake accounts.

Environment variables (values are private, never paste them into a chat): `DATABASE_URL` (local: session pooler 5432; Netlify: transaction pooler 6543 with `?pgbouncer=true&connection_limit=1`), `JWT_SECRET`, `SMTP_USER`, `SMTP_PASS`, optionally `ADMIN_EMAIL`.

## 10. Status

**Live:** an older version (commit `bb03c2a`). Netlify's free credits ran out, so later deploys were skipped. The billing period was due to end on 31 December, so new credits should be available from 1 January (not yet confirmed).

**Pushed but not live:** email password reset and the refund page (commit `a107f6c`).

**Given but not confirmed as applied:** automatic status refresh after approval; "full refund" wording.

**To do:**
- Trigger one deploy once credits return, after checking the SMTP variables in Netlify.
- Make the GitHub repository private (it was public when last checked).
- Change the instructor password if not done since it was shared in a chat.
- Remove fake accounts and the test Zoom class.
- Add the five-level syllabus, batch dates, a sample video and a privacy page.
- Test on phones.

## 11. How to help the owner

- Writes in Bangla, English or a mix, and is new to coding.
- Give very small steps and exact copy-paste commands, or say exactly which lines to remove and what to paste.
- Test locally and `git commit`. **Push only when asked**, because each deploy uses Netlify credits.
- Do not run `npm audit fix --force` or a major Prisma upgrade casually.
- Do not invent reviews, syllabus content or dates.
