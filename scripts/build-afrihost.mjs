// Builds the version of the site that runs on Afrihost shared hosting (Apache, PHP, MySQL).
// Every page is rendered once to an HTML file, and the contact form posts to api/contact.php.
// Usage: npm run build:afrihost   Result: dist/afrihost
import { spawn, spawnSync } from "node:child_process";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const out = path.resolve("dist/afrihost");
const web = path.join(out, "public_html");
const port = 4599;
const base = `http://127.0.0.1:${port}`;
const env = {
  ...process.env,
  NITRO_PRESET: "node-server",
  VITE_CONTACT_ENDPOINT: "/api/contact.php",
  // This version never talks to the Lovable Cloud database.
  VITE_SUPABASE_URL: "",
  VITE_SUPABASE_PUBLISHABLE_KEY: "",
  VITE_SUPABASE_PROJECT_ID: "",
};

await rm(".output", { recursive: true, force: true });
const built = spawnSync("npx", ["vite", "build"], { stdio: "inherit", env });
if (built.status !== 0) process.exit(built.status ?? 1);

await rm(out, { recursive: true, force: true });
await cp(".output/public", web, { recursive: true });

const server = spawn(process.execPath, [".output/server/index.mjs"], {
  stdio: "inherit",
  env: { ...env, PORT: String(port), HOST: "127.0.0.1" },
});
try {
  for (let i = 0; ; i++) {
    try {
      await fetch(`${base}/robots.txt`);
      break;
    } catch (error) {
      if (i > 50) throw error;
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  const save = async (url, file, status = 200) => {
    const res = await fetch(base + url, { redirect: "follow" });
    if (res.status !== status) throw new Error(`${url} answered ${res.status}`);
    const body = await res.text();
    if (body.includes(base)) throw new Error(`${url} contains the build address`);
    const target = path.join(web, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, body);
    return body;
  };
  const sitemap = await save("/sitemap.xml", "sitemap.xml");
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, u]) => new URL(u).pathname);
  if (!pages.includes("/")) throw new Error("The sitemap lists no home page");
  for (const page of pages) {
    const name = page.replace(/^\/|\/$/g, "");
    await save(page, name ? `_pages/${name}.html` : "index.html");
  }
  await save("/page-not-found", "404.html", 404);
  console.log(`Saved ${pages.length} pages`);
} finally {
  server.kill();
}

const src = path.resolve("hosting/afrihost");
const contactSource = await readFile("src/lib/contact.ts", "utf8");
const version = /PRIVACY_VERSION = "([^"]+)"/.exec(contactSource)?.[1];
if (!version) throw new Error("PRIVACY_VERSION not found in src/lib/contact.ts");
const php = await readFile(path.join(src, "api/contact.php"), "utf8");
await mkdir(path.join(web, "api"), { recursive: true });
await writeFile(path.join(web, "api/contact.php"), php.replace("__PRIVACY_VERSION__", version));
await cp(path.join(src, ".htaccess"), path.join(web, ".htaccess"));
await cp(path.join(src, "greenacre-config.php"), path.join(out, "greenacre-config.php"));
console.log(`Ready to upload: ${out}`);
