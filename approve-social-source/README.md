# Approve

Eine produktionsnahe SaaS-Webapp für Social-Media-Agenturen. Agenturen planen Inhalte, sammeln Kundenfeedback und dokumentieren Freigaben an einem Ort. Das Interface folgt der bereitgestellten Refero-Vorlage: warmer Papiergrund, graphitfarbene Typografie, feine Linien, kompakte Controls und bewusst wenig visuelles Rauschen.

## Architektur

- **Next.js App Router + TypeScript** für Marketingseiten, Agentur-App, Kundenportal und Route Handler
- **Tailwind CSS v4** für das lokale Designsystem
- **Supabase** für Auth, Postgres, Storage und strikt mandantenfähige RLS-Regeln
- **Polar** für Checkout, Kundenportal und Subscription-Webhooks
- **Resend** für Freigabe- und Erinnerungs-E-Mails
- **Vercel Cron** für automatische Erinnerungen
- **Zod** für serverseitige Eingabevalidierung

Die UI enthält absichtlich lokale Demo-Daten, damit der komplette Ablauf sofort ohne externe Konten testbar ist. Sobald Supabase-Variablen gesetzt sind, schützt `proxy.ts` die Dashboard-Routen. Die Server-Endpunkte nutzen dann ausschließlich authentifizierte Supabase-Sitzungen.

## Lokal starten

Voraussetzungen: Node.js 20.9+ und pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Öffne `http://localhost:3000`. Relevante Demo-Einstiege:

- `/` — Landingpage
- `/dashboard` — Agentur-Dashboard
- `/dashboard/posts/p1` — Post-Detail mit Kommentaren
- `/portal` — Kundenfreigabe
- `/onboarding` — vierstufiges Onboarding

## Supabase einrichten

1. Neues Supabase-Projekt erstellen.
2. `supabase/migrations/202607130001_initial_schema.sql` im SQL Editor ausführen oder mit der Supabase CLI migrieren.
3. Einen Auth-Nutzer anlegen und optional `supabase/seed.sql` lokal ausführen.
4. Projekt-URL und Keys in `.env.local` eintragen.
5. In Auth die Callback-URL `http://localhost:3000/auth/callback` sowie die Produktionsdomain erlauben.

Die Migration erzeugt alle Kern-Tabellen, Indizes, Foreign Keys, Trigger und RLS-Policies. `post-media` ist ein privater Bucket mit 250-MB-Limit und Allowlist für JPG, PNG, WebP, MP4 und MOV. Mandantenzugriff wird zentral über `current_agency_ids()`, `can_access_client()` und `can_access_post()` ermittelt.

## Polar einrichten

1. In Polar drei monatliche Produkte für Starter, Agency und Pro anlegen.
2. Produkt-IDs und Access Token in `.env.local` hinterlegen.
3. Webhook auf `https://DEINE-DOMAIN/api/polar/webhook` setzen.
4. Webhook-Secret als `POLAR_WEBHOOK_SECRET` setzen.
5. Metadatum `agency_id` am Checkout übergeben, damit Webhooks eindeutig einer Agentur zugeordnet werden.

Die Route `/api/polar/checkout` erzeugt Checkout-Sessions. Der Webhook aktualisiert den Subscription-Status idempotent anhand der Polar Subscription ID. Der Button „Plan verwalten“ ist im Demo-Modus simuliert; in Produktion wird er an eine von Polar erzeugte Customer-Portal-Session angeschlossen.

## Resend und Erinnerungen

1. Domain bei Resend verifizieren.
2. `RESEND_API_KEY` und `EMAIL_FROM` setzen.
3. `CRON_SECRET` als Vercel-Environment-Variable setzen.
4. `vercel.json` plant stündlich `/api/cron/reminders` ein.

Die Datenbankfunktion `posts_due_for_reminder()` liefert Freigaben nach 24 Stunden, 72 Stunden und 5 Tagen. Nach Versand wird ein Audit-Eintrag angelegt. Vor Produktivbetrieb sollte ein eigener `reminder_deliveries`-Unique-Key ergänzt werden, damit parallele Cron-Ausführungen keine doppelte Mail versenden können.

## Deployment auf Vercel

1. Repository zu Vercel verbinden.
2. Alle Variablen aus `.env.example` in Preview und Production setzen.
3. Supabase-Auth-Redirects auf die Vercel-Domains ergänzen.
4. Build Command `pnpm build`, Install Command `pnpm install`.
5. Polar-Webhook nach dem ersten Production-Deploy auf die finale URL ändern.

## Qualität prüfen

```bash
pnpm typecheck
pnpm build
```

## Noch offene Produktionsaufgaben

- UI-Demo-State vollständig durch Supabase Queries/Mutations ersetzen
- Drag-and-drop-Multi-Upload mit resumable Uploads und echtem Fortschritt verdrahten
- Polar Customer-Portal-Session serverseitig erzeugen; Webhook-Signatur an das im Polar-Dashboard gelieferte Standardformat final angleichen
- E-Mail-Templates als React Email Templates gestalten und Zustellstatus speichern
- Rate Limiting (z. B. Vercel Firewall/Upstash) für öffentliche Freigabelinks aktivieren
- Freigabetokens ausschließlich als Hash speichern und Rohwert nur beim Erstellen ausgeben
- Reminder-Delivery-Lock gegen parallele Cron-Ausführungen ergänzen
- E2E-Tests mit Playwright, Accessibility-Audit und Monitoring (Sentry/OTel)
- AV-Scan für Uploads, Video-Transcoding/Thumbnails und DSGVO-Aufbewahrungsregeln
- Custom-Domain-Verifizierung für White-Label-Portale
