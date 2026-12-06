# Languway-English and the central LANGUWAY platform

## What is already prepared in this site (all INACTIVE until you give the official settings)
| Piece | File | State |
|---|---|---|
| Site identity (`siteId: "english"`) | `central.js` | ready |
| Consent manager (external services, anonymous stats, reminders) | `consent.js` | **active** |
| Anonymous statistics (6 whitelisted events, no name/username/location) | `central.js` | off: needs `statsEndpoint` and the visitor's consent |
| Error reports (scrubbed: e-mails, keys and long numbers removed) | `central.js` | off: needs `errorEndpoint` and consent |
| Study reminders (local, generic text only) | `central.js`, Settings > Notifications | **active** while the app is open |
| Web Push receiver (generic text only) | `sw.js` | waiting for `vapidPublicKey` and a push sender |
| Account deletion | Settings > Privacy and cookies | **active** with the current Supabase project |

## What is NOT done, and why
- **LANGUWAY ID (shared sign-in):** the site still signs in with its own Supabase project (username + password). Switching to the central project needs its official `supabaseUrl` and `anonKey`. No key or address was invented.
- **Progress stays independent:** each learner's progress is saved as this site's own data. When the central login is connected, progress rows must be keyed by `(user id, site id = "english")` with Row Level Security. Needed from the central project: the table name/columns for site progress and the RLS policies.
- **Push notifications when the app is closed:** needs the central project to hold the VAPID key pair, store subscriptions, and send pushes from an Edge Function.
- **Central admin dashboard, Sentry, Edge Functions, scheduled jobs, storage:** nothing here can connect to them yet. Information needed: endpoints, the admin roles design, and (for Sentry) a DSN if you choose it.

## Information needed from the central project
1. `supabaseUrl` and the public `anonKey` (never a service_role key).
2. The progress table design for the four sites and its RLS policies.
3. `statsEndpoint` and `errorEndpoint` (or the Edge Function URLs).
4. VAPID public key and the push-sending function.
5. The site domain (for `sitemap.xml`, canonical links and Search Console).
6. Owner's legal name, postal address and registration number for the legal pages.
