# Xpense — Professional Expense Management Web Application

Xpense is a feature-rich, high-performance Expense Management Web Application built with **React**, **Vite**, and **Chart.js**. It features a premium, responsive dark modern UI, robust client-side mock authentication, expense CRUD, automatic LocalStorage data persistence, and beautiful interactive charts. It is completely mobile-friendly with fluid hover micro-animations and smooth page-transitions.

---

## 🌟 Key Features

* **Mock Authentication**: Supports logging in and registering via Email + Password, Phone Number + Password, or simulated Google credentials.
* **Full CRUD Operations**: Log new expenses, edit existing entries, and delete outdated logs.
* **Visual Data Analytics**:
  * **Monthly Trend Bar Chart**: Historic tracking over the last 6 months.
  * **Category Breakdown Doughnut**: Spending percentage representation per category (Food, Travel, Shopping, Bills, Health, Fun, Education, Other).
* **Summary Stats Blocks**: Live aggregates of this month's total, today's total, and percentage differences compared to last month.
* **Smart Filter & Search**: Search expenses by description, notes, or categories, and select specific month filter pills.
* **Detailed Comparative Analytics**: View side-by-side category and monthly spend changes for the last two active billing months.
* **Premium Theme Styles**: Sleek dark modern grid UI utilizing glassmorphism, tailored variables, and layout structures.
* **Data Persistence**: Synchronizes expenses database, profile attributes, and registry users in LocalStorage.
* **Fluid Responsiveness**: Switches layouts from a desktop topbar/sidebar to a mobile bottom navigation bar.

---

## 🛠️ Tech Stack

* **Core**: [React 18](https://react.dev/) (Functional Components, `useState`, `useEffect` Hooks)
* **Build Tool**: [Vite](https://vitejs.dev/) (Fast development server & Rollup builder)
* **Charts Engine**: [Chart.js](https://www.chartjs.org/) & [react-chartjs-2](https://react-chartjs-2.js.org/)
* **Languages**: HTML5, Vanilla CSS3, Modern JavaScript (ES6+), JSX
* **Fonts**: Syne, Outfit, JetBrains Mono (imported via Google Fonts)

---

## 📸 Screenshots Section

*Add your own high-resolution screenshots of the dashboard inside a `/screenshots` folder.*

| Desktop Dashboard View | Mobile Navigation & FAB |
| :--- | :--- |
| ![Desktop Dashboard](https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80) | ![Mobile Dashboard](https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=200&q=80) |

---

## 🚀 Installation & Local Launch

Follow these steps to run the application on your computer:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18.0.0 or higher recommended).

### 2. Extract and Access Directory
Open your terminal and navigate to the project directory:
```bash
cd expense-management
```

### 3. Install Package Dependencies
Install all package configurations:
```bash
npm install
```

### 4. Boot Dev Server
Start the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

---

## 📦 Available Scripts

In the project directory, you can run:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Runs the app in development mode at `http://localhost:3000`. |
| `npm run build` | Builds the optimized production bundles into a `dist/` folder. |
| `npm run preview` | Runs a local web server to preview the production build files locally. |

---

## 📦 Deployment Guides

### 1. Deploying to Vercel (Recommended)
Vercel integrates natively with Vite projects:
1. Install Vercel CLI globally: `npm install -g vercel`.
2. Run `vercel` in the project root.
3. Authenticate, select your workspace, and choose to deploy the project.
4. Vercel will automatically detect Vite, configure build commands (`npm run build`), build outputs (`dist`), and deploy.

### 2. Deploying to Render
Render provides static site hosting:
1. Create a free account on [Render](https://render.com/).
2. Click **New +** and choose **Static Site**.
3. Connect your GitHub repository.
4. Set the following settings:
   * **Build Command**: `npm run build`
   * **Publish Directory**: `dist`
5. Click **Create Static Site**.

### 3. Deploying to GitHub Pages
To host the site on GitHub pages:
1. Install the `gh-pages` package: `npm install --save-dev gh-pages`.
2. Add the homepage URL to `package.json`:
   ```json
   "homepage": "https://<your-username>.github.io/expense-management/"
   ```
3. Update scripts in `package.json` to include:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Configure base paths in `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/expense-management/',
     plugins: [react()],
   });
   ```
5. Run the deploy script:
   ```bash
   npm run deploy
   ```

---

## 🐙 Git Workflow & Push Commands

Initialize Git in your folder and upload the files to your repository:

### 1. Initialize Local Repository
```bash
git init
```

### 2. Stage All Project Files
```bash
git add .
```

### 3. Create a Structured Commit
Use clean, descriptive commit messages:
```bash
git commit -m "feat: implement React + Vite Expense Tracker app with ChartJS, auth, and dark CSS layout"
```

### 4. Link and Push to GitHub
Create a repository named `expense-management` on GitHub, then run:
```bash
git remote add origin https://github.com/<your-github-username>/expense-management.git
git branch -M main
git push -u origin main
```

#### Good Commit Message Examples
* `feat: add Compare component with Mo-M progress tracks`
* `fix: resolve responsive scaling of categories layout on screen widths <= 400px`
* `style: enhance glassmorphism borders and custom scrollbar styles`
* `docs: complete installation commands and deployment workflow inside README`

---

## ✍️ Author

* **Your Name** — [GitHub Profile](https://github.com/<your-github-username>)
* Portfolio-ready template created in May 2026.
* License: [MIT](LICENSE)
