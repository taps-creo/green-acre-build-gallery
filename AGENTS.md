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
- Real client photography lives as lovable-assets pointers in src/assets/real/ and is referenced only by project data; all other sections use generated images in src/assets/ so the two never mix.
- Motion respects prefers-reduced-motion and reveals render visible before hydration (see src/components/site/motion.tsx).
- Every page opens on a dark full-bleed hero (PageHero or the home hero) because the header renders light until scrolled.
