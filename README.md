<div align="center">

# Hitendra Marathe | Developer Portfolio

**A full-stack portfolio built with React, Django REST Framework and PostgreSQL**

![React](https://img.shields.io/badge/React_18-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Django](https://img.shields.io/badge/Django_5.2-092E20?style=flat-square&logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/Django_REST_Framework-A30000?style=flat-square)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

[**Live Site**](https://hitendra-marathe.vercel.app) · [**LinkedIn**](https://www.linkedin.com/in/hitendra-marathe-98599722b/) · [**Email**](mailto:hitendramarathe45@gmail.com)

</div>

## Overview

This is the source code for my personal portfolio. A React single-page application presents my projects, services, skills and experience, and a Django REST API supplies the content and stores contact form messages. I can update the content from the Django admin without redeploying the frontend.

## Features

- **API-driven content:** profile, projects, services, skills, experience and education are stored in PostgreSQL and managed through the Django admin
- **Light and dark themes:** follow the system setting, with a toggle that remembers the choice
- **Static fallback:** the frontend shows bundled data if the API is unreachable
- **Contact form:** server-side validation, field-level error messages and per-IP rate limiting (10 submissions per hour by default)
- **Repeatable seeding:** one command loads the initial content and can be run again without creating duplicates (it resets seeded rows to their original text)
- **Environment-based configuration:** secrets, hosts, CORS origins and database settings stay out of the code
- **Automated tests:** cover the portfolio endpoints, contact form and seed command

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 18, React Router 6, Vite 6, Tailwind CSS 4, Lucide icons |
| Backend | Python, Django 5.2, Django REST Framework |
| Database | PostgreSQL |
| Production | Gunicorn, WhiteNoise, Firebase Hosting configuration |

## Project Structure

```text
portfolio-website/
├── backend/
│   ├── apps/
│   │   ├── contact/        # Contact form API
│   │   └── portfolio/      # Portfolio content API and seed command
│   ├── config/             # Django settings and root URLs
│   ├── .env.example
│   ├── manage.py
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/     # Shared UI and home page sections
    │   ├── data/           # Static fallback content
    │   ├── pages/          # Route-level pages
    │   └── services/       # API client
    ├── .env.example
    └── package.json
```

## Getting Started

### Prerequisites

- Python 3.10 or later
- Node.js 20 or later
- PostgreSQL, with an empty database and a user that can access it

### 1. Clone the repository

```bash
git clone https://github.com/Hitendra15/portfolio-website.git
cd portfolio-website
```

### 2. Start the backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env             # then set SECRET_KEY and the DB_* values
python manage.py migrate
python manage.py seed_portfolio
python manage.py createsuperuser # optional, for admin access
python manage.py runserver
```

The API runs at `http://127.0.0.1:8000/api/` and the admin at `http://127.0.0.1:8000/admin/`.

### 3. Start the frontend

In a second terminal, from the project root:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The site runs at `http://localhost:5173`.

## Environment Variables

**Backend** (`backend/.env`)

| Variable | Description |
| --- | --- |
| `SECRET_KEY` | Django secret key; required when `DEBUG` is off |
| `DEBUG` | `True` for local development; defaults to `False` |
| `ALLOWED_HOSTS` | Comma-separated hosts the API accepts |
| `CORS_ALLOWED_ORIGINS` | Comma-separated frontend origins allowed to call the API |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` | Local PostgreSQL connection |
| `DATABASE_URL` | Optional; replaces the `DB_*` values and requires SSL |
| `CONTACT_THROTTLE_RATE` | Optional; contact form limit per IP, `10/hour` by default |

**Frontend** (`frontend/.env`)

| Variable | Description |
| --- | --- |
| `VITE_API_BASE_URL` | Base URL of the API, such as `http://127.0.0.1:8000/api` |

## API Reference

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/profile/` | Introduction, contact links, photo and resume paths |
| `GET` | `/api/projects/` | List active projects; add `?featured=true` for featured only |
| `GET` | `/api/projects/<slug>/` | Retrieve one project |
| `GET` | `/api/services/` | List services |
| `GET` | `/api/skills/` | List skills grouped by category |
| `GET` | `/api/experience/` | List work experience |
| `GET` | `/api/education/` | List education |
| `POST` | `/api/contact/` | Submit a message with `name`, `email`, `subject` and `message` |

## Running Tests

From the `backend` directory, with PostgreSQL running and a database user allowed to create databases:

```bash
python manage.py test
```

## Author

**Hitendra Marathe**, Python Backend Developer in Pune, India

- **GitHub:** [@Hitendra15](https://github.com/Hitendra15)
- **LinkedIn:** [hitendra-marathe](https://www.linkedin.com/in/hitendra-marathe-98599722b/)
- **Email:** [hitendramarathe45@gmail.com](mailto:hitendramarathe45@gmail.com)
