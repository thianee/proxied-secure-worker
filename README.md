# proxied-secure-worker

Cloudflare Worker for `https://tunnel.proxied.asia/secure*`.

## Endpoints

- `GET /secure`
  - Returns HTML:
    `${EMAIL} authenticated at ${TIMESTAMP} from ${COUNTRY}`
  - `${COUNTRY}` links to `/secure/${COUNTRY}`

- `GET /secure/{COUNTRY}`
  - Returns the flag from a private R2 bucket
  - Content-Type: `image/svg+xml`

## Auth

Protected by Cloudflare Access (Google IdP).
Worker reads:
- `cf-access-authenticated-user-email`

## R2

- Bucket: `proxied-flags` (private)
- Objects: `flags/{COUNTRY}.svg` (e.g. `flags/MY.svg`, `flags/US.svg`)

## Deploy

```bash
npx wrangler login
npx wrangler deploy
