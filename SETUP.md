# Rafi Islamic Academy — setup guide

## What is included
- Responsive English public website
- Courses, packages, contact details and admission enquiry form
- Optional Supabase connection for saving admission enquiries
- Admin sign-in and an enquiries dashboard (Supabase Auth)
- PWA manifest and service worker for a basic installable web experience
- Supabase SQL schema with row-level security policies

## Important limitations
This is a starter website, not a fully audited school-management platform. The current admin dashboard lists admission enquiries only. It does not yet provide student billing, automatic recurring charges, attendance management, parent accounts, progress reports, automated email reminders or a payment gateway. Those should be added in later phases and tested before real family/student data is collected.
The public admission form uses a mailto fallback until Supabase is configured. The form does not confirm enrolment.
Never put a Supabase `service_role` key in browser JavaScript. Use only the project URL and public anon/publishable key.

## 1. Publish on GitHub Pages
1. Sign in to GitHub and create a new repository named `rafi-islamic-academy`.
2. Choose **Public** if you want to use GitHub Pages on the free GitHub plan.
3. Upload the complete contents of this folder (not just the ZIP file). Keep the folder structure unchanged.
4. Open repository **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for GitHub Pages to publish. Your site address will look like `https://YOUR-USERNAME.github.io/rafi-islamic-academy/`.

## 2. Configure admission storage and admin login (Supabase)
1. Create a Supabase project at https://supabase.com/.
2. In Supabase, open **SQL Editor**, paste the contents of `supabase-schema.sql`, and run it.
3. Open **Project Settings → API** (or API Keys) and copy the Project URL and public anon/publishable key.
4. Edit `js/config.js`. Replace `https://YOUR-PROJECT.supabase.co` and `YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY` with your real values.
5. In Supabase **Authentication → Users**, create your own admin user with an email and a strong password. Confirm the email if required.
6. Copy that user's UUID from the user details.
7. In SQL Editor, run this statement with the real UUID:
   `insert into public.admin_users (user_id, role) values ('YOUR-ADMIN-USER-UUID', 'admin');`
8. Visit `/admin/login.html` on your published site and sign in.

Do not share the admin password. Do not add a public sign-up page for admin accounts.

## 3. Test before sharing
- Submit a test admission enquiry using an email address you control.
- Confirm the record appears in Supabase `admissions`.
- Sign in to `/admin/login.html` and confirm the enquiry appears in the dashboard.
- Test on a phone and a computer.
- If Supabase is not configured, the enquiry form opens the visitor's email app instead; it will not store the enquiry on the website.

## 4. Payments
The package prices on the page are examples only. No online card checkout is connected in this starter version. Initially confirm fees with parents and record payments manually in your own secure bookkeeping system. Check Payoneer's eligibility and terms for receiving tuition payments from parents before using Payment Requests. Never ask parents to send card details or passwords by email or WhatsApp.

## 5. Child privacy and safeguarding
- Collect only information necessary to arrange lessons.
- Obtain parent/guardian consent before enrolling a minor.
- Do not publish children's names, photos, recordings, schedules or progress publicly.
- Use private meeting links and share them only with the relevant parent.
- Restrict database access; test access rules with a non-admin account.
- Publish a privacy notice and a clear cancellation/missed-lesson policy before accepting enrolments.
- Review privacy and child-protection requirements applicable to the countries where families live.

## 6. Custom email and domain
A custom domain can be connected later through GitHub Pages Settings → Pages → Custom domain. Configure DNS as GitHub instructs and enable HTTPS after DNS verification.

## Future development phases
1. Student records linked to parent accounts
2. Weekly timetable with time-zone conversion
3. Attendance and lesson notes
4. Monthly invoices, manual payment verification and receipts
5. Automated reminders and parent progress reports
6. Payment provider integration, only after confirming provider eligibility and terms
