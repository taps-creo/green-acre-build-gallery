import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { BackToTop, Cursor, Loader, PageTransition, SmoothScroll } from "@/components/site/GlobalFx";
import { contact } from "@/lib/site-data";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">Go home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end. You can try refreshing or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">Try again</button>
          <a href="/" className="rounded-full border px-5 py-2.5 text-sm font-medium text-foreground">Go home</a>
        </div>
      </div>
    </div>
  );
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Green Acre Designs",
  description: "Exhibition stand, corporate stage and retail space design and construction in Johannesburg and Cape Town.",
  url: "https://greenacredesigns.co.za",
  telephone: contact.phone,
  email: contact.email,
  foundingDate: "2012",
  openingHours: "Mo-Fr 09:00-18:00",
  address: { "@type": "PostalAddress", streetAddress: "Prism Business Park, Ruby Close, Fourways", addressLocality: "Johannesburg", postalCode: "2191", addressCountry: "ZA" },
  location: [
    { "@type": "Place", name: "Johannesburg office", address: { "@type": "PostalAddress", streetAddress: "Prism Business Park, Ruby Close, Fourways", addressLocality: "Johannesburg", postalCode: "2191", addressCountry: "ZA" } },
    { "@type": "Place", name: "Cape Town office", address: { "@type": "PostalAddress", addressLocality: "Cape Town", addressCountry: "ZA" } },
  ],
  sameAs: [contact.linkedin, contact.facebook],
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Green Acre Designs — Exhibition Stands & Experiences" },
      { name: "description", content: "Exhibition stands, corporate stages and retail spaces designed and built in Johannesburg and Cape Town." },
      { name: "author", content: "Green Acre Designs" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#1F3D2B" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(path);
  useEffect(() => { if (path !== first.current) { window.scrollTo(0, 0); first.current = "__navigated"; } }, [path]);

  return (
    <QueryClientProvider client={queryClient}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-accent focus:px-4 focus:py-2">Skip to content</a>
      <SmoothScroll />
      <Loader />
      <Cursor />
      <Header />
      <main id="main">
        {first.current === path ? <Outlet /> : <PageTransition k={path}><Outlet /></PageTransition>}
      </main>
      <Footer />
      <BackToTop />
    </QueryClientProvider>
  );
}
