# 🧱 Application Architecture

---

# 📂 Folder Structure

/app
/components
/screens
/navigation
/hooks
/context
/services
/utils
/supabase
/ai

---

# 🧩 Component Architecture

## UI Components
Reusable visual components only.

## Screen Components
Responsible for page layout and logic.

## Service Layer
Handles API and Supabase communication.

---

# 🧠 State Management

Use:
- React Context OR Zustand
- React Query for server state

---

# 🔐 Authentication Architecture
- Supabase Auth
- Role-based navigation guards
- Auth context provider

---

# 📡 API Architecture

All Supabase queries must go through service files.

Example:
- authService.ts
- contributionService.ts
- applicationService.ts

---

# 🧱 Code Rules

- Functional components only
- Strict TypeScript usage
- Separate UI and logic
- Reusable hooks
- Modular design

---

# 🧭 Navigation Architecture

Use:
- Expo Router OR React Navigation

Navigation flows must be separated by role.

---

# 🚀 Performance Optimization

- Lazy screen loading
- Query caching
- Optimized Supabase queries
