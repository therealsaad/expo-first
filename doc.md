# 📌 Features Documentation

This document defines all application features categorized by user roles and system modules.

---

# 🔐 Authentication Features

## User Login
- Email and password authentication using Supabase
- Role-based routing after login
- Secure session handling
- Logout support

---

## User Registration
Fields:
- Full Name
- UserID
- Phone Number
- Address
- Reference Source
- Monthly Update Subscription

---

# 👥 Member Features

## Member Dashboard
Members can:
- View last 10 contributions
- View total donation amount
- View contribution history
- View sponsored scholarships

---

## Contribution System

Members can:
- Make new contributions
- Choose payment method:
  - UPI
  - QR Code
  - Manual Entry

Contribution Fields:
- Amount
- Payment Method
- Date
- Notes
- Anonymous option

---

## Scholarship Sponsorship

Members can:
- View last 50 funded scholarships
- View student details
- View scholarship utilization

---

## Student Referral

Members can:
- Refer students
- Track referral status
- View scholarship approval result

---

# 🎓 Student Features

## Student Dashboard
Students can:
- View application status
- Receive notifications
- View scholarship history

---

## Scholarship Application
Students must:
- Fill application form
- Upload required documents
- Submit application

Required Fields:
- Education Details
- Family Income
- Institution Details
- Scholarship Reason

---

## Application Status Tracking
Status Types:
- Pending
- Approved
- Rejected

---

# 🧑‍💼 Admin Features

## Member Management
Admins can:
- View member list
- Search members
- View member contributions

---

## Application Management
Admins can:
- View pending applications
- Approve or reject applications
- Assign scholarship amount
- Add admin notes

---

## Contribution Management
Admins can:
- Add manual contributions
- Add guest contributions
- Assign contributions to members
- Track total trust funds

---

# 🧾 Guest Features

Guests can:
- Make quick donations
- Enter basic information
- Complete payment without account

---

# 🤖 AI Features

AI should provide:
- Application summarization
- Contribution summaries
- Fund analytics
- Scholarship recommendations
