<div align="center">

  <img src="https://knecht.works/styleguide/favicon/favicon.svg" alt="Knecht" width="112" height="112">

# test-craftcms-mix

<p>
  <img src="https://img.shields.io/badge/Craft%20CMS-5-e5422b?logo=craftcms&logoColor=white" alt="Craft CMS 5">
  <img src="https://img.shields.io/badge/PHP-8.4-777BB4?logo=php&logoColor=white" alt="PHP 8.4">
  <img src="https://img.shields.io/badge/DDEV-nginx--fpm-02A8E2?logo=docker&logoColor=white" alt="DDEV · nginx-fpm">
  <img src="https://img.shields.io/badge/Laravel%20Mix-6-f9322c?logo=laravel&logoColor=white" alt="Laravel Mix 6">
  <img src="https://img.shields.io/badge/Browsersync-3-ec2f71" alt="Browsersync 3">
  <img src="https://img.shields.io/badge/Knecht-e2e%20fixture-b7f8a2?labelColor=09090b" alt="Knecht e2e fixture">
  <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License">
</p>

</div>

A [DDEV](https://ddev.com)-based Craft CMS 5 project used as an end-to-end test fixture for [Knecht](https://knecht.works). It's a multi-site setup (`en` primary, `de`, `gb`) with front-end assets built via [Laravel Mix](https://laravel-mix.com) and [Tailwind CSS 3](https://v3.tailwindcss.com), plus [Browsersync](https://browsersync.io) proxying the site on port 3000. It mirrors a customer setup that uses `npm run serve` (Mix in watch mode with Browsersync) as its dev server.

## Setup

Requires [DDEV](https://ddev.readthedocs.io/en/stable/users/install/ddev-installation/) and a Docker provider (Docker, OrbStack, or Colima).

```bash
ddev start                      # boot the containers
ddev composer install           # install PHP dependencies
cp .env.example .env            # then fill in CRAFT_APP_ID / CRAFT_SECURITY_KEY
ddev import-db --file=seed/db.sql.gz   # import the demo seed (admin / admin123)
ddev npm ci
ddev npx mix                    # build web/assets/css/app.css and web/assets/js/app.js
ddev npm run serve              # or: watch with Browsersync on port 3000
```

Mix reads `.env` itself, so Browsersync proxies `SITE_URL`.

`webpack` is pinned to `~5.105.4`: Laravel Mix 6 is unmaintained and breaks with newer webpack releases. From 5.106.0 webpack validates the options of webpackbar's `ProgressPlugin` and rejects them, and from 5.107.0 `webpack/lib/SizeFormatHelpers` no longer exists.

The badge `mix-build` on every page uses the class `.fixture-marker` from `src/css/app.css`. If it is green, the Mix build ran; change its color to see whether a watcher picks up changes.

## What this fixture tests

Knecht starts a ddev environment and a preview for every session. With the customer's setup the preview hung, because Browsersync proxies `SITE_URL`, which is not the preview URL.

1. **Old way (expected to fail like the customer's):** dev server `npm run serve`, port `3000`.
2. **New way:** boot commands `ddev composer install` and `ddev npm ci && ddev npx mix`, dev server `npx mix watch`, port left empty.

## URLs

`ddev launch` opens the primary site in your browser.

| Role             | URL                                         |
| ---------------- | ------------------------------------------- |
| EN               | `https://en.craftcms-mix.ddev.site`         |
| DE               | `https://de.craftcms-mix.ddev.site`         |
| Control panel    | `https://cp.craftcms-mix.ddev.site/admin`   |
