# Issachar Progeny Mission Website

First polished static version for `https://issacharprogenymission.org`.

## What is included

- Animated home page with generated ministry artwork
- About, ministries, searchable resources, gallery, contact, registration, invite, and admin dashboard sections
- Mission language and ministry pillars adapted from the Issachar Ministry handbook
- Interactive canvas manga tracing Moses and Jesus as covenant mediators, including the Last Supper declaration of the new covenant
- Document-ready library folders and a website document catalog
- Search and category filters for resources
- Preview forms that save submissions to the browser dashboard with `localStorage`
- Admin dashboard preview passcode: `IPM2026`

## Publish on Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare, create a Pages project from that repository.
3. Use these settings:
   - Framework preset: `None`
   - Build command: leave empty
   - Output directory: `/`
4. Connect the custom domain `issacharprogenymission.org`.

## Next upgrade

Replace the preview-only dashboard with a real CMS or database-backed admin area. Good options are Decap CMS with GitHub, Sanity, Supabase, or Cloudflare D1 depending on how much editing and login behavior is needed.

## Document folders

- `documents/handbooks`
- `documents/bible-studies`
- `documents/worship`
- `documents/teacher-training`
- `documents/events`
- `documents/media`

Add public website documents to the right folder, then update `data/document-resources.js` with the file path in `href`.
