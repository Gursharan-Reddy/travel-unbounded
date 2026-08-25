# Travel Unbounded - Full Stack Developer Assignment (Phase 1)

## Overview
A production-style travel company website built for **Travel Unbounded** showcasing destination packages, company heritage, and a fully functional travel enquiry booking pipeline with robust client & server-side validation and database persistence.

## Tech Stack
- **Frontend & Backend**: Next.js (App Router) & React
- **Styling**: Plain CSS (Custom modular stylesheet)
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel

## Features
- **Responsive UI**: Fully responsive Home, About, and Contact pages with reusable destination cards.
- **Booking Enquiry Form**: Captures full passenger details, hotel tiers, and travel dates.
- **Dual Validation**: Client-side form validation combined with stringent server-side API validation preventing invalid or past-date submissions.
- **Database Persistence**: Securely stores enquiries in Supabase with timestamps (`created_at`).
- **UX States**: Interactive loading indicators, inline success banners, and friendly error handling.

## Local Setup & Installation
1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd travel-unbounded

1. Install dependencies:
npm install

2. Configure environment variables:
Create a .env.local file in the root directory and add:
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

3. Run the development server:
npm run dev
Open http://localhost:3000 in your browser.

## API Endpoints
**POST /api/enquiry**: Validates input payload and stores travel booking enquiries into Supabase.