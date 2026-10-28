<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Site content (services, projects, contact, image URLs) lives in src/lib/site-data.ts; pages read from it so copy changes happen in one place.
- Sitemap static URLs derive from explicit route staticData.sitemap decisions. Project URLs derive from the public site-data collection through typed router locations so new public pages stay discoverable without exposing internal endpoints. Omit lastmod unless authoritative page-specific timestamps exist.
- Legal notices use standalone content routes and a shared LegalPage layout so footer and form links resolve to readable policies.
- Contact requests use a validated server function and a private contact_submissions table with no visitor read access. Store before sending the fixed owner notification through the managed email helper so delivery failure cannot lose an enquiry.
- App emails use the managed template registry and synchronous send helper only. Do not add email queues or email database tables because delivery is managed by Lovable.
- Real client photography lives as lovable-assets pointers in src/assets/real/ and is selected through site data for projects and the homepage hero; other sections use generated imagery.
- Motion respects prefers-reduced-motion and reveals render visible before hydration (see src/components/site/motion.tsx).
- Page heroes use the shared light image overlay with dark typography, and the header uses the dark official logo on a light surface so navigation stays legible across routes.
- Project listings link directly to individual project pages and read their summaries and exhibition labels from site data, so every project has one consistent source of wording.
- Client-strip raster logos use background-cleaned asset pointers in src/assets/clients; original assets remain untouched to preserve previous deployments.
- The homepage hero lives in its own component: editorial copy beside an self-drawing SVG stand sketch (src/components/site/StandSketch.tsx) vectorised from a generated architectural drawing into stand-sketch-paths.ts, animated with CSS stroke-dash so it renders on the server with no WebGL, and the hero must fit 100svh on mobile and desktop.
