# Security Policy

zacess.com is a static site served from Cloudflare. No server code runs and the site holds no
accounts or personal data. A flaw that lets a page, a synced file or the deploy do more than that
is taken seriously.

## Scope

In scope:

- A way past the Content Security Policy or the other headers in `public/_headers`
- Script injection through a page, the search index or content copied from a product release
- A sync script trusting a file it should reject, so a tampered release could change the site
- The studio running code or loading files from anywhere other than this site and its media host
- The deploy or check workflows exposing a token or publishing something other than what `main`
  builds

## Out of scope

- Vulnerabilities in a Zacess product (report those in that product's repository)
- Cloudflare's platform and Cloudflare Web Analytics (report those to Cloudflare)
- Reports from automated scanners with no demonstrated impact, such as missing headers on a
  redirect

## Supported versions

Only the live site and the latest commit on `main` receive security fixes.

## Reporting a vulnerability

> [!IMPORTANT]
> Report privately, never in a public issue or discussion. Use
> [GitHub private vulnerability reporting](https://github.com/zacesshq/website/security/advisories/new)
> or email [security@zacess.com](mailto:security@zacess.com) with details and reproduction steps.
> Expect an acknowledgement within a few days. The site's
> [security.txt](https://zacess.com/.well-known/security.txt) lists the same routes.
