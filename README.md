# Forge Structural
Standalone Next.js App Router site in strict TypeScript. Ported from Forge Structural preview revision 1798259809193. No Floot login, CDN or runtime required. Includes the homepage, contact details, quote form, three project galleries with keyboard navigation, 25 local image files and bundled Barlow fonts. The development footer notice is hidden by default.

## Run locally
Use Node 24 and npm. From the directory containing package.json run:

    npm ci
    npm run dev

Visit http://localhost:3000 and /projects. For production testing run npm run build then npm start. Run npm run typecheck to check types.

## Connect enquiries before launch
1. Create a new Supabase project. In SQL Editor run setup.sql once. It creates three tables, two restricted functions and a private forge-plans bucket. Allow 50 MiB files in the project storage settings.
2. Copy .env.example to .env.local for local development. Fill SUPABASE_URL with the project URL and SUPABASE_SERVICE_ROLE_KEY with the server-only service role key. Never commit this key or use a NEXT_PUBLIC_ prefix for it.
3. In Vercel add the same two server variables to the intended environments. Use a separate Supabase project for testing if you need isolated data. Without credentials the site renders but enquiry submission returns 503.
4. Submit a test enquiry with a small PDF. Match the displayed reference in Table Editor → forge_enquiries. Find the corresponding enquiry in forge_files and open its path from Storage → forge-plans. Confirm anonymous users cannot read plans. Treat all uploads as untrusted and scan before opening.
5. Monitor forge_enquiries directly. No email alerts, CRM sync or migration of existing records are included. Remove abandoned files with null enquiry after 24 hours using the Storage dashboard first, then delete the corresponding file rows. Configure retention and backups before collecting customer data.

Uploads use signed direct PUTs to private storage, keeping large plans out of Vercel functions. The API validates file extensions and declared sizes, checks stored sizes on submission, and limits requests per hashed IP (10 submissions and 50 upload tickets per hour). It relies on the hosting proxy setting x-real-ip. Set additional platform abuse controls as needed.

## Vercel
Commit the extracted contents including package-lock.json to your own repository. Import that repository in Vercel, choose the directory containing package.json as root, select Next.js and Node 24, set the variables above and deploy. Leave output directory and build command at framework defaults. Check the preview deployment before attaching a public domain. Confirm business name, contact details and image permissions before launch.

## Editing
- app/page.tsx and app/_index.module.css control the homepage.
- app/projects/page.tsx and projects.module.css contain gallery data and presentation.
- public/images contains the original site assets.
- app/api/enquiry/route.ts, app/schema.ts, app/uploadPlan.ts and app/planFileRules.ts handle submissions.
