# Green Acre Build Gallery

https://greenacredesigns.co.za/

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://green-acre-build-gallery.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/964d49fa-c49c-4a5a-a60c-ceb92cf38f98).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Hosting it somewhere else

Everything the site shows, including all photos and the video, is in this repository.

The site needs a host that can run server code. Static file hosting is not enough. To build it for a plain Node.js server:

```sh
npm i
NITRO_PRESET=node-server npm run build
node .output/server/index.mjs
```

Without `NITRO_PRESET` the build targets Cloudflare Workers. Other hosts are listed in the [Nitro deployment docs](https://nitro.build/deploy).

### Contact form

The pages work without a database. The contact form does not: it saves each enquiry before emailing it, and the server key for the current Lovable Cloud database cannot be exported.

1. Create a Supabase project.
2. Run the SQL files in `drizzle/migrations` on it.
3. Set these variables on the new host, for both the build and the running server:
   - `SUPABASE_URL` and `VITE_SUPABASE_URL`
   - `SUPABASE_PUBLISHABLE_KEY` and `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `SUPABASE_PROJECT_ID` and `VITE_SUPABASE_PROJECT_ID`
   - `SUPABASE_SERVICE_ROLE_KEY` (secret, never commit it)

Enquiries already received are not in this repository. Export them from Lovable Cloud.
