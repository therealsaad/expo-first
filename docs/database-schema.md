# 🗄️ Supabase Database Schema

---

# Users Table
Stores all application users.

Fields:
- id (UUID)
- name
- role (member, student, admin)
- phone
- address
- reference_source
- monthly_updates
- created_at

---

# Contributions Table
Stores donation records.

Fields:
- id
- user_id
- amount
- payment_method
- note
- created_at

---

# Applications Table
Stores scholarship applications.

Fields:
- id
- student_id
- education_details
- family_income
- institution_name
- course_details
- reason
- documents
- status
- ai_summary
- admin_notes

---

# Scholarships Table
Stores approved scholarships.

Fields:
- id
- student_id
- sponsor_member_id
- amount
- description
- status
- created_at

---

# Referrals Table
Stores student referral records.

Fields:
- id
- member_id
- student_name
- contact_details
- status

---

# 🔒 Row Level Security Rules

Members:
- Access own contributions
- Access sponsored scholarships

Students:
- Access own applications

Admins:
- Full access
