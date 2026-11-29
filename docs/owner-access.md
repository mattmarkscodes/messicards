# Private owner access

The public collection works without any environment variables. Owner access stays
locked until `OWNER_EMAIL` is configured and a verified Netlify Identity account
matches it. An authenticated visitor account is not sufficient.

## Activate on Netlify

1. Enable Netlify Identity on the existing `messicardscom` project. Set registration
   to **Invite only**. Keep the public site accessible to visitors.
2. Set `OWNER_EMAIL` to the collector's Identity email in Netlify's runtime/Functions
   environment. It must not use a `NEXT_PUBLIC_` prefix.
3. Set `NETLIFY_IDENTITY_URL` to
   `https://www.messicards.com/.netlify/identity`. The app communicates with the official
   Identity REST API; it does not implement password storage or JWT signing.
   Use the primary domain directly: redirects can strip the authorization header
   and make a newly issued session appear expired.
4. Securely copy the existing `OWNER_LEDGER_KEY` from local `.env.local` to Netlify's
   runtime/Functions environment. Do not generate a replacement for an existing
   encrypted ledger. Keep the key backed up in a password manager.
5. Deploy the application. Invite the owner account through Netlify. The owner
   accepts the email invitation and chooses their own password. Default invitation
   and recovery links that land on `/` are forwarded to `/10`.
6. Verify real login, recovery, logout, account restriction, and private record
   retrieval on Netlify before relying on this view. Local tests use a simulated
   provider and do not replace this deployment check.

Do not enable whole-site password protection: this design has a public collection
and a private owner view within the same site.

There are no public sign-in links. Type `vault` into the collection command field
and press Enter to open `/10`. The keyword is navigation only; credentials and
server verification are still required. The old `/owner` page is removed and
returns 404 without redirecting to the sign-in page. Default invitation and
recovery emails must land on `/` or `/10`.

The `/10` page shares the collection terminal's design, including session checks,
activation notices, sign-in, recovery, and password setup. After sign-in, “Open
collection” returns to `/?owner=1`, which requests fresh server verification before
displaying private records in the terminal inspector. The query parameter only
requests a session check; it never grants access.

## What remains private

Purchase costs, valuations, sources, acquisition dates, budgets, upgrade plans, and
private notes live in `.private/owner-records.json`. This directory is Git-ignored.
The repository stores an AES-256-GCM encrypted copy at
`data/owner-ledger.enc.json`. Its key is held separately in `.env.local` and the
Netlify runtime environment. Never commit either plaintext records or the key.

The migration preserved 34 valuations from the previous website. They are estimates
with no recorded valuation date, not purchase costs. No purchase prices or upgrade
intentions were inferred. The one-of-one had no dollar value in the original data.

The public inventory and browser receive a relative value order only, from
`data/value-order.ts`. When a valuation changes, update that order separately if
needed. Value ordering is intentionally public; dollar figures stay private.
Earlier repository history may still contain the old valuation fields.

## Agent maintenance

```bash
# Already initialized in this checkout. Use only when preparing a new checkout:
npm run ledger:init

# Edit .private/owner-records.json, then update the encrypted payload:
npm run ledger:encrypt

# Recover plaintext from the encrypted payload and the correct key:
npm run ledger:decrypt
```

Decryption refuses to overwrite an existing working ledger unless explicitly
called with `--replace`. Initialize only when the existing key is available, or
when starting a genuinely new ledger. Keep a backup of the key outside the repo.

Records are keyed by the permanent `id` in `data/collection.ts`, not the title,
slug, or card's array position. An example with fictional values:

```json
{
  "currency": "USD",
  "records": {
    "example-card-id": {
      "cost": 100,
      "value": 125,
      "valueAsOf": "2026-11-28",
      "purchaseDate": "2026-10-01",
      "source": "Private purchase source",
      "upgrade": {
        "active": true,
        "target": "PSA 8 or better with strong centering",
        "budget": 175,
        "notes": "Wait for the right copy."
      }
    }
  }
}
```

Keep the spreadsheet as the reconciliation source until raw holdings, purchase
records, and the exact Megacracks checklist have been imported.

## Access boundary

- Provider-verified account with confirmed email must match `OWNER_EMAIL`.
- Tokens are held in HTTP-only, SameSite Strict cookies; production cookies are
  Secure. Tokens are never returned in application JSON or stored in localStorage.
- Private API responses prohibit browser and CDN caching.
- Every private read checks the session on the server against Identity's `/user`.
- Every mutation checks the request origin. Refresh checks ownership again.
- Encrypted data fails closed when its key is absent or the payload is modified.
- The public page payload contains no private ledger records.
- Sessions refresh on owner-page load and when returning to the owner tab. Logout
  clears both cookies and requests provider-side refresh-token revocation.

Run `npm test` for the security regression checks. No production credentials or
real external identity requests are used by those tests.
