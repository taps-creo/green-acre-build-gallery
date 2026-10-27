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
- Real client photography is stored as lovable-assets pointers in src/assets/real/; generated mood images only fill gaps where no real photo exists.
- Motion respects prefers-reduced-motion and reveals render visible before hydration (see src/components/site/motion.tsx).
