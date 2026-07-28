# TMSMediCoach Gewinnspiele

Next.js + Supabase Anmeldung für parallele Gewinnspiele.

## Setup

1. Dependencies: `npm install`
2. `.env.local` aus `.env.example` befüllen (Supabase URL + Publishable/Anon Key)
3. Dev-Server: `npm run dev`

## Gewinnspiele verwalten

Über das Supabase Table Editor (`giveaways`, `entries`):

- Neues Gewinnspiel: Zeile in `giveaways` mit eindeutigem `slug`
- Social-Links: `whatsapp_url`, `instagram_url`, `website_url`
- Deaktivieren: `is_active = false` oder `ends_at` in die Vergangenheit setzen

Öffentliche URLs:

- Übersicht: `/`
- Anmeldung: `/g/[slug]`
