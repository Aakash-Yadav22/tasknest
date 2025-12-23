````md
# TaskNest 🗂️

TaskNest is a modern task management (to-do) web application built with **Next.js** and **Supabase**. It allows users to authenticate securely and manage their personal tasks through a clean, responsive dashboard interface.

The project demonstrates real-world frontend and backend integration, including authentication, database usage, and CRUD operations.

<img width="1316" height="669" alt="Screenshot 2025-12-23 at 10 10 53 PM" src="https://github.com/user-attachments/assets/8098eb41-3942-4f3d-86fd-920ce8b9804d" />
<img width="1440" height="399" alt="Screenshot 2025-12-23 at 10 26 54 PM" src="https://github.com/user-attachments/assets/dfc2301c-885f-4252-83c3-2813aa806803" />
<img width="1440" height="589" alt="Screenshot 2025-12-23 at 10 27 34 PM" src="https://github.com/user-attachments/assets/b78510e4-6beb-44c9-a7d6-d54fcc474bad" />


## ✨ Features

- User authentication with email and password (Supabase Auth)
- Personalized dashboard for each user
- Create, edit, delete, and complete tasks
- Task status management
- Light and dark mode support
- Responsive and modern UI

## 🛠️ Tech Stack

Frontend:
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

Backend / Database:
- Supabase (Authentication & PostgreSQL)

Tooling:
- pnpm

## 📂 Project Structure

tasknest/
├── app/          # Next.js routes and layouts  
├── components/   # Reusable UI components  
├── lib/          # Supabase client utilities  
├── public/       # Static assets  
└── screenshots/  # App screenshots  

## 🚀 Getting Started

1. Clone the repository
```bash
git clone https://github.com/your-username/tasknest.git
cd tasknest
````

2. Install dependencies

```bash
npx pnpm install
```

3. Set up environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

4. Run the development server

```bash
npx pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
