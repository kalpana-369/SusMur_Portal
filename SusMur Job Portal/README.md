# SusMur Job Portal

A full-featured Candidate + Admin Job Portal built with vanilla HTML, CSS, and JavaScript, powered by Firebase Realtime Database for live sync and EmailJS for automated email notifications.

---

## Table of Contents

1. [Features Overview](#features-overview)
2. [Portal Pages](#portal-pages)
3. [How to Run](#how-to-run)
4. [Admin Portal Guide](#admin-portal-guide)
5. [Candidate Portal Guide](#candidate-portal-guide)
6. [Email Notifications](#email-notifications)
7. [Firebase Sync](#firebase-sync)
8. [Bug Fixes](#bug-fixes)
9. [Troubleshooting](#troubleshooting)
10. [Demo Accounts](#demo-accounts)

---

## Features Overview

### Admin Portal
- Secure admin login (susmurhr@gmail.com / Password@123)
- Dashboard with live stats (total jobs, candidates, applications)
- Post, edit, and delete job listings
- View all candidate applications
- Shortlist or Reject candidates with one click
- Automatic email sent to candidate on shortlist/reject
- View candidate resume (PDF viewer)
- Real-time Firebase sync across devices

### Candidate Portal
- Create a new account (register)
- Log in and log out securely
- Browse all active job listings
- Apply for jobs (with resume upload)
- View Applied Jobs page showing live application status
- Application status updates: Pending to Shortlisted or Rejected
- Save/unsave jobs
- Password recovery

---

## Portal Pages

| Page | Description |
|------|-------------|
| index.html | Admin login page |
| dashboard.html | Admin dashboard with stats |
| candidates.html | Admin candidates list with shortlist/reject |
| jobs.html | Admin job management |
| user_login.html | Candidate login page |
| user_register.html | Candidate create account page |
| user_forgot.html | Candidate password recovery page |
| user_dashboard.html | Candidate dashboard |
| user_jobs.html | Candidate browse jobs page |
| user_applied.html | Candidate applied jobs and status page |
| user_saved.html | Candidate saved jobs page |
| portal_qr.html | QR Code to candidate portal login |

---

## How to Run

### Option 1: Open Directly (Recommended)
Simply open any .html file in a modern browser (Chrome, Edge, or Firefox).
No server required. The portal runs entirely in the browser using localStorage + Firebase.

### Option 2: Live Server (VS Code)
1. Install the Live Server extension in VS Code
2. Right-click index.html and select Open with Live Server
3. Browser opens at http://127.0.0.1:5500

---

## Admin Portal Guide

### Step 1 - Login
- Open index.html
- Email: susmurhr@gmail.com
- Password: Password@123

### Step 2 - Dashboard
- View live stats: total jobs, candidates, applications
- Navigate using the sidebar

### Step 3 - Manage Candidates
1. Click Candidates in the sidebar
2. All job applicants are listed with name, role, date, and current status
3. Click Shortlist (green) or Reject (red) on any candidate row
4. Status updates immediately in both Admin Portal and Candidate Portal
5. An automated email is sent to the candidate with the decision

### Step 4 - Manage Jobs
1. Click Jobs in the sidebar
2. Add new jobs using the Post Job button
3. Edit or delete existing jobs using the action buttons

---

## Candidate Portal Guide

### Step 1 - Create Account
1. Open user_register.html or click Register from the login page
2. Wait for the Loading spinner to finish (Firebase sync, max 5 seconds)
3. Fill in: Full Name, Email, Password (min 6 characters), Confirm Password, Experience, Skills
4. Upload a Resume PDF (optional)
5. Click Create My Profile
6. Success message: Account created successfully! Please log in now.
7. You will be redirected to the login page

### Step 2 - Login
1. Open user_login.html
2. Wait for the Loading spinner to finish (max 5 seconds)
3. Enter your registered email and password
4. Click Login to proceed to your Candidate Dashboard

Note: If you see Incorrect email or password, check that Caps Lock is off and you are using the exact email and password from registration.

### Step 3 - Browse and Apply for Jobs
1. Click Browse Jobs from the dashboard
2. View all active job listings with details
3. Click Apply Now on any job
4. Application is submitted instantly
5. Check status in Applied Jobs

### Step 4 - Check Application Status
1. Click Applied Jobs from the sidebar
2. See all your applications with live status:
   - Pending: Admin has not reviewed yet
   - Shortlisted: You have been shortlisted! Check your email.
   - Rejected: Not selected this time. Check your email.

### Step 5 - Password Recovery
1. Go to user_forgot.html
2. Enter your registered email address
3. Your password will be displayed on screen

---

## Email Notifications

When the admin shortlists or rejects a candidate, an automated email is sent via EmailJS.

### Shortlisted Email
- Subject: Congratulations! You have been Shortlisted - [Role] at SusMur
- Body: Congratulations message with role details

### Rejected Email
- Subject: Application Update - [Role] at SusMur
- Body: Polite rejection message with well-wishes

### EmailJS Configuration (in js/app.js)
- Public Key: EYZ7esCYkXbifbK7q
- Service ID: service_xq348zs
- Shortlisted Template: template_ttha12u
- Rejected Template: template_kwza5bg

---

## Firebase Sync

All data is synced to Firebase Realtime Database so that admin decisions appear instantly in the candidate portal.

### Firebase Project
- Project: susmur-job-portal
- Database URL: https://susmur-job-portal-default-rtdb.firebaseio.com
- Data stored at path: susmur_data/

### How Sync Works

| Action | What is Pushed to Firebase |
|--------|---------------------------|
| Admin shortlists or rejects | susmur_candidates |
| Candidate registers | susmur_users |
| Candidate applies for job | susmur_applications, susmur_candidates, susmur_applications_count |
| Login page loads | Pulls susmur_users (with 5s timeout fallback) |
| Applied Jobs page loads | Pulls susmur_candidates for latest status |

---

## Bug Fixes

### Fix 1 - Login Button Stuck Loading (FIXED)
Problem: The login button showed Loading forever if Firebase was slow or offline, blocking login completely.
Fix: Added a 5-second timeout fallback. After 5 seconds the button is always re-enabled so the user can log in using locally cached data.

### Fix 2 - Registered Users Being Deleted (FIXED)
Problem: initializeDatabase() had a critical bug. If the user list had fewer than 10 entries, it would wipe the entire list and restore default demo accounts, deleting any newly registered candidates.
Fix: Changed the logic to merge default demo accounts into existing users without overwriting real registrations. Real accounts are never deleted.

### Fix 3 - Wrong Password Error on Correct Credentials (FIXED)
Problem: loginUserAccount() was not trimming the email and password before comparison. A trailing space would cause login to fail even with correct credentials.
Fix: Both email and password are now trimmed before matching.

### Fix 4 - Firebase Pull Overwriting Local Users (FIXED)
Problem: When pulling from Firebase, the entire local user list was replaced with the cloud version. A user who just registered but whose data had not synced yet would be lost.
Fix: The pull now merges cloud users with local users, keeping locally-registered accounts that are not yet in Firebase.

### Fix 5 - Registration Page Stuck and Not Submitting (FIXED)
Problem: Same loading timeout issue as login. The register button was stuck in the loading state indefinitely on slow connections.
Fix: Same 5-second timeout fallback added to registration and forgot password pages.

### Fix 6 - Applied Jobs Status Not Updating (FIXED)
Problem: The applied jobs page was reading stale local data rather than pulling fresh status from Firebase.
Fix: The applied jobs page now pulls susmur_candidates from Firebase on every load to get the latest admin decisions.

### Fix 7 - Admin Shortlist/Reject Not Persisting (FIXED)
Problem: Status update was saved to localStorage but not immediately pushed to Firebase, causing candidate portal to still show Pending.
Fix: Status updates now push to Firebase immediately with a consistent push-then-update pattern.

---

## Troubleshooting

### The button shows Loading forever
- Check your internet connection (Firebase requires internet)
- After 5 seconds the button will auto-enable and you can still log in
- Data will sync on next successful connection

### Wrong password error even with correct credentials
- Passwords are case-sensitive. Make sure Caps Lock is off.
- Try the Forgot Password page to confirm your saved password
- Clear browser cache and try again

### Newly registered account not found on login
- Register and log in in the same browser session
- Give Firebase 5-10 seconds after registration to sync before logging in
- If on a different device, wait for Firebase sync to complete

### Application status still shows Pending after admin action
- Refresh the Applied Jobs page (it pulls fresh data every time)
- If admin just updated status, wait 5-10 seconds and refresh
- Make sure admin actually clicked Shortlist or Reject and saw a success message

### Admin Shortlist/Reject buttons not working
- Make sure you are logged in as admin (susmurhr@gmail.com)
- Refresh the candidates page and try again
- Check browser console (F12) for any JavaScript errors

---

## Demo Accounts

### Admin Account
| Field | Value |
|-------|-------|
| Email | susmurhr@gmail.com |
| Password | Password@123 |
| Login Page | index.html |

### Demo Candidate Accounts (all use password: password123)

| Name | Email |
|------|-------|
| Rajesh Kumar | rajesh@naukri.com |
| Priya Sharma | priya@naukri.com |
| Amit Patel | amit@naukri.com |
| Sneha Reddy | sneha@naukri.com |
| Vikram Malhotra | vikram@naukri.com |
| Pooja Nair | pooja@naukri.com |
| John Doe | john@naukri.com |
| Jane Smith | jane@naukri.com |
| Karan Malhotra | karan@naukri.com |
| Meera Sen | meera@naukri.com |

You can also create your own account using the Register page.

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| HTML5 | Page structure and semantics |
| Vanilla CSS3 | Styling, animations, glassmorphism |
| JavaScript ES6+ | All logic and state management |
| Firebase Realtime Database | Cloud sync between admin and candidate portals |
| EmailJS | Automated email notifications to candidates |
| Font Awesome | Icons |
| Google Fonts (Inter) | Typography |

---

Contact: hr@susmur.com
SusMur Job Portal - Connecting Talent with Opportunity
