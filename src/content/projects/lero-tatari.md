---
title: Lero Tatari Village Website
date: 2026-10-01
period: Oct 2026 - Oct 2026
role: Backend Engineer
stack:
  - Laravel
  - PHP
  - MySQL
  - Sanctum
  - Inertia
  - React
  - Pest
summary: REST API and CMS for a village profile site, with token auth, role-based access and server-side input sanitizing.
repo: https://github.com/aliefrisaldy/Lero-Tatari
---

## Context

Desa Lero Tatari needed a public profile site and a CMS that village staff could use without touching code. Content spans officials, vision and mission, demographics, news, tourism destinations and a gallery, and each of those needs an editor. The public pages have to stay read-only and fast, while admin writes need authentication, roles and a record of who changed what.

## What I did

- Built the REST API in Laravel with a public group (landing data, news detail) and an admin group behind Sanctum bearer tokens.
- Added role-based access: operators manage content, and user management sits behind a super admin middleware.
- Designed the MySQL schema and Eloquent models for officials, missions, demographics, news, destinations, galleries and users, with an activity log that records who changed what.
- Validated every write with Laravel's request validation and sanitized rich text through a shared HTML sanitizer before it reaches the database.
- Covered the API with Pest feature tests and kept Pint and Larastan checks running in CI.

## Result

The public site and the admin panel run as one Laravel application. Endpoints and auth flows are covered by Pest tests that run on every push, and static analysis and code style checks gate the build.
