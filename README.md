# Shrinath Adhav — React + Tailwind Portfolio

A responsive personal portfolio built with React, Vite, Tailwind CSS v4, and Lucide icons.

## 1. Requirements
- Node.js (LTS recommended)
- npm
- VS Code (recommended)

Check your installation:
```bash
node -v
npm -v
```

## 2. Install and run
Open this project folder in VS Code / terminal:
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## 3. Production build
```bash
npm run build
npm run preview
```
The production website is generated in the `dist` folder.

## 4. Personalize the portfolio
Edit `src/data/portfolio.js`:
- Update name, email, phone, LinkedIn and GitHub URLs.
- Verify project repository URLs.
- Add a live deployment URL to each project's `live` field when available.
- Update skills, project descriptions, education, or certificates if your resume changes.

## 5. Resume PDF
The supplied resume is copied to `public/resume.pdf`. The hero section's Download Resume button downloads this file. Replace it with your latest PDF using the same filename.

## 6. Add your own photo (optional)
Place a professional image in `public/profile.jpg`, then replace the `SA` initials block in `src/components` / `src/App.jsx` with:
```jsx
<img src="/profile.jpg" alt="Shrinath Adhav" className="h-28 w-28 rounded-full object-cover" />
```

## 7. Contact form
This starter uses direct email links (`mailto:`), so no backend is required. If you want a form that submits messages without opening the visitor's email app, connect a form service or build a backend endpoint. Do not put private API keys in frontend code.

## 8. Deployment
You can deploy the `dist` folder using Vercel, Netlify, or Cloudflare Pages. For Vercel:
1. Push this project to your GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

## Notes
- The portfolio content is based on the uploaded resume.
- The project repository URLs are prefilled as likely repository links and should be opened and verified before publishing.
- Do not publish personal contact details unless you are comfortable making them public.
