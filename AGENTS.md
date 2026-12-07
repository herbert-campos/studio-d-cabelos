# AGENTS.md — Studio D Cabelos

Sistema standalone (sem Lovable, sem GitHub, sem deploy automático). Trabalho local.

## Architecture
- Salon facts, services and anamnesis questions live only in `src/lib/salon.ts`
  (`SERVICES`, `STUDIO_D_QUESTIONS`, `SERVICE_DURATIONS`, `HOURS_NOTE`); the AI
  prompt is generated from it so site and assistant never disagree.
- **No prices, no deposit.** Every service has `price: 0` and shows "Consultar valor".
  Bia never states or estimates prices. Bookings confirm directly — there is no
  payment step, no Mercado Pago code, no webhook. Do not reintroduce prices or
  a deposit without the owner confirming it.
- AI receptionist streams from `src/routes/api/chat.ts` (Google Gemini,
  model `gemini-3.5-flash-lite`, key from `GEMINI_API_KEY_STUDIOD` only — never
  fall back to another key; missing key returns "IA não configurada") with server
  tools that read slots and insert bookings.
- Hair photos go to the private `hair-photos` bucket; the team page reads bookings
  and signed download links via a server function.
- Anamnesis questions use `when` + `visibleQuestions`; the photo step is optional
  (`askPhoto`, `photoRequired` is currently always false) — never hardcode
  prices or rules in components.
- Button-click metrics go to `cta_clicks` via `src/lib/track.ts` and store only a
  button id + timestamp (no personal data).
- Admin actions (list, status change, delete, signed photo URLs) are server functions
  in `src/lib/admin.functions.ts` that verify the admin role before using the admin client.
- Availability comes from real bookings + agenda blocks via the `busy_slots(date)`
  DB function (times + durations only, no personal data); `slotsFor(date, busy, duration)`
  blocks overlaps — never fake/random availability.
- Client ranking and "away" lists are computed in `src/lib/clients.ts` from bookings
  grouped by normalized phone; keep that logic pure and covered by `src/test/clients.test.ts`.
- Hair simulations use a separate server function and transient photos, never booking
  storage; shared style-to-service mapping keeps visual previews connected to existing
  catalog services.
- Background video keeps a static photo underneath and reveals only decoded frames;
  failure, blocked autoplay and reduced motion must leave the photo visible.
- Background video stays mounted and preloaded; passive capture gesture listeners
  synchronously retry muted inline playback even with pending autoplay, alongside
  visibility return and a bounded timer, to recover mobile playback without controls.
- The Supabase migration set in `supabase/migrations/` is COMPLETE for a fresh
  project: `20261119000000_studio_d_baseline.sql` creates all tables, the `app_role`
  enum, `busy_slots`/`has_role`, RLS policies and the `hair-photos` bucket; the
  waitlist/salon_settings migrations and the Drizzle RLS-tightening migration apply
  on top. Write new additive SQL migrations on top of this set, never rewrite history.
- Placeholders to confirm with the owner (see README): opening hours (ter–sáb 9h–19h),
  per-service durations, Micro Labial / Penteado e Make photos.
