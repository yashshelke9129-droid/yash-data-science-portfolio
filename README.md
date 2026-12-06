# Yash Shelke — Data Science & Analytics Portfolio

Personal portfolio for **Yash Harish Shelke**, a third-year B.Sc. Computer Science student at K. V. Pendharkar College, University of Mumbai.

**Live site:** https://yashshelke.vercel.app

The portfolio presents selected analytics and machine-learning work, technical case studies, published credentials, education and contact information.

## Built with

- Next.js 14 App Router
- React 18
- Tailwind CSS 4
- Framer Motion
- Vercel deployment

## Site map

| Route | Purpose |
|---|---|
| `/` | Professional introduction, selected work and technical focus |
| `/about` | Education, working approach and technical toolkit |
| `/projects` | Searchable and filterable project collection |
| `/case-studies` | Technical case studies for HITMAN 360 and LogiShield |
| `/certificates` | Published credential PDFs |
| `/resume` | Resume preview and PDF download |
| `/contact` | Contact details and message form |

## Featured work

### HITMAN 360

A cricket career analytics application using Cricsheet men's JSON data, a PostgreSQL data model, FastAPI endpoints and a Next.js interface.

- Live: https://hitman-360-plum.vercel.app/
- Repository: https://github.com/yashshelke9129-droid/HITMAN360
- Case study: https://yashshelke.vercel.app/case-studies#hitman-360

### LogiShield

A logistics decision-support application covering shipment risk, disruption monitoring, forecasting, route analysis, recovery planning and what-if scenarios.

- Live: https://logishield-eta.vercel.app/
- Repository: https://github.com/yashshelke9129-droid/Logishield
- Case study: https://yashshelke.vercel.app/case-studies#logishield

The LogiShield case study distinguishes the offline Random Forest experiment from the lightweight formula-based runtime documented for production. Its development dataset is synthetic/augmented; the reported metrics are not presented as real-world operating performance.

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/yashshelke9129-droid/yash-data-science-portfolio.git
cd yash-data-science-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

Create a production build with:

```bash
npm run build
npm run start
```

## Project structure

```text
src/
  app/
    about/
    case-studies/
    certificates/
    contact/
    projects/
    resume/
    page.js
    layout.js
    globals.css
  components/
    Navbar.js
    Footer.js
public/
  certificates/
  projects/
  profile.jpeg
  resume.pdf
```

## Content and data integrity

- The credential page links only to PDFs currently present in `public/certificates/`.
- The projects page contains eight projects; two have dedicated technical case studies.
- HITMAN 360 statistics are limited by the available Cricsheet records. The API returns a coverage note and does not claim complete career coverage.
- LogiShield training metrics are explicitly labelled as an offline experiment on synthetic/augmented development data. They are not represented as production model metrics.
- Project descriptions should be read alongside the linked repositories and their implementation notes.

## Contact and profiles

- LinkedIn: https://www.linkedin.com/in/yashshelke8939/
- GitHub: https://github.com/yashshelke9129-droid
- Portfolio: https://yashshelke.vercel.app
