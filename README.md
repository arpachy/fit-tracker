## 📸 Preview

<div align="center">
  <img src="./public/homepage.png" alt="FITLOG Homepage Preview" width="100%" />
</div>

# 🏋️‍♂️ FITLOG — Workout Library & Daily Plan Tracker

**Train hard, log honest.**  
A modern, dark-themed fitness web application to browse workouts, build your daily exercise plan, save favorites, and track your minutes and calories in real time.

🔴 Live link: https://fit-tracker-qiei-ix5tan3xn-arpachy.vercel.app/

![Next.js](https://img.shields.io/badge/Next.js-App_Router-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-Context_API-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styled-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Toastify](https://img.shields.io/badge/React_Toastify-Notifications-ccff00?style=for-the-badge&logoColor=black)

</div>

---

## 📖 About the Project

**FITLOG** is a sleek, responsive workout planner designed to keep your daily training simple and distraction-free. Featuring a high-contrast dark UI with electric lime accents (`#ccff00`), it lets you explore a curated library of exercises, view detailed instructions, cap your daily lifts at **5 workouts**, and manage your saved favorites effortlessly.

---

## ✨ 5 Key Features

1. **Dynamic Today's Plan & Saved Tabs (`My Plan`)**  
   Switch seamlessly between **Today's Plan** and **Saved** workouts with dedicated URL tab support (`/myPlan?tab=plan` & `/myPlan?tab=saved`) and instant sorting by **Duration**, **Calories**, or **Rating**.

2. **Real-Time Metrics Calculation**  
   Automatically calculates and displays total **Exercises**, **Minutes**, and **Calories** dynamically based on whichever tab (`Today's Plan` or `Saved`) is currently active.

3. **Live Navbar Badges with Global State (`FitContext`)**  
   Powered by React Context API, the navigation bar updates **Plan** and **Saved** item counts instantly across all pages without manual refreshes.

4. **Minimalist Toast Notifications**  
   Provides clean, instant feedback via `react-toastify` when adding, completing, removing, or attempting to add duplicate workouts (with custom icons and no distracting close buttons).

5. **Polished Routing, Loading & Error Handling**  
   Includes a custom **404 Not Found** page for invalid routes, smooth loading animations while fetching workout data, and reload-safe dynamic routing for deployment.

---

## 🛠️ Technologies Used

| Category | Technology |
| :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) (App Router) |
| **UI Library** | [React](https://react.dev/) & Context API (`FitContext`) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) |
| **Typography** | [Oswald](https://fonts.google.com/specimen/Oswald) via `next/font/google` |
| **Notifications** | [React Toastify](https://fkhadra.github.io/react-toastify/) |
| **Optimization** | Next.js `<Image />` & `<Link />` components |

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── Components/
│   │   ├── Navbar.js            # Live Plan/Saved badges & navigation
│   │   └── fitDetails/          # Action buttons with Toastify alerts
│   ├── myPlan/
│   │   └── page.js              # Today's Plan & Saved management page
│   ├── workout/[id]/
│   │   └── page.js              # Dynamic workout detail route
│   ├── globals.css              # Tailwind & custom theme styles
│   ├── layout.js                # Root layout with FitContext & ToastContainer
│   ├── loading.js               # Loading spinner animation
│   └── not-found.js             # Custom 404 error page
└── context/
    └── fitContext.js            # Global state for planList & savedList
