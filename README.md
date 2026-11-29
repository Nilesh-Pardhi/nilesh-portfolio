# Nilesh Pardhi — Data Analyst Portfolio

Personal Data Analyst portfolio for **Nilesh Pardhi**, showcasing projects, technical skills, education, certifications, and internship experience in **Python, SQL, Excel, and Power BI**.

## Features

- **Modern Analytics Aesthetic**: Deep dark background (`#0B0D10`), elevated surface cards (`#15181D`), and crisp crimson accents (`#DC2626` / `#B91C1C`) with high-contrast typography.
- **Complete Recruiter Sections**:
  - Sticky responsive navigation bar with prominent Resume download (`Nilesh_Pardhi_Data_Analyst_Resume.pdf`)
  - Hero section with headline, availability status, CTAs, and interactive analytics/profile showcase
  - Authentic About Me section covering the transition from Computer Technology Diploma to B.Tech AI & ML
  - Categorized Technical Toolkit with interactive category filters (no fake proficiency bars)
  - 4 Data Analytics Projects with filtering and deep-dive modals (plus a dedicated 14-section case study page for ICC Cricket World Cup 2023 Analysis)
  - Education timeline (Nagpur Institute of Technology, Government Polytechnic Sakoli)
  - Certifications section with verified Certificate IDs and configurable credential links
  - Internship & Experience section (CODSOFT & WebGurukul) + Achievements
  - Contact form powered by Resend (`/api/contact`) with validation, rate-limiting, honeypot protection, and `mailto:` fallback

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Production Build & Node Server

```bash
npm run build
npm start
```

Serves `dist/` and `/api/contact` on `http://localhost:3000`.

## Environment Variables (`.env`)

Copy `.env.example` to `.env` and configure:

- `RESEND_API_KEY` — Your server-side Resend API key (`re_...`)
- `CONTACT_EMAIL` — Recipient email address
- `RESEND_FROM_EMAIL` — Authorized sender address (e.g., `Portfolio Contact <onboarding@resend.dev>`)
