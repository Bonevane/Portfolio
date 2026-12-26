// Build step: one static HTML file per route, so crawlers and link-preview
// bots that don't run JavaScript still get the right title, description,
// canonical URL and social tags. Also writes a real 404 page and a sitemap
// generated from the project and gallery data.
import fs from "node:fs";
import path from "node:path";
import { seo, siteUrl, projectSeo } from "../src/data/Seo.js";
import { cards, projects } from "../src/data/Cards.js";
import { experiences } from "../src/data/ExperienceData.js";
import { sectionMap } from "../src/data/Sections.js";
import { picsLeft, picsRight } from "../src/data/Pictures.js";

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function setAttr(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`seoPages: tag not found for ${pattern}`);
  return html.replace(pattern, (_, before, after) => `${before}${esc(value)}${after}`);
}

function pageFor(template, entry) {
  const url = entry.path ? siteUrl + entry.path : siteUrl + "/";
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(entry.title)}</title>`);
  html = setAttr(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, entry.description);
  html = setAttr(html, /(<meta\s+name="title"\s+content=")[^"]*(")/, entry.title);
  html = setAttr(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, entry.title);
  html = setAttr(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, entry.description);
  html = setAttr(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, url);
  html = setAttr(html, /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, entry.title);
  html = setAttr(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, entry.description);
  html = setAttr(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, url);
  html = setAttr(
    html,
    /(<meta\s+name="robots"\s+content=")[^"]*(")/,
    entry.noindex ? "noindex, nofollow" : "index, follow"
  );
  if (entry.image) {
    html = setAttr(html, /(<meta\s+property="og:image"\s+content=")[^"]*(")/, entry.image.url);
    html = setAttr(html, /(<meta\s+name="twitter:image"\s+content=")[^"]*(")/, entry.image.url);
    html = setAttr(html, /(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/, entry.image.alt);
    html = setAttr(html, /(<meta\s+name="twitter:image:alt"\s+content=")[^"]*(")/, entry.image.alt);
    // The default share image is a JPEG; project thumbnails may be WebP/PNG.
    html = html.replace(/\s*<meta\s+property="og:image:(type|width|height)"[^>]*>/g, "");
  }
  return html;
}

const absUrl = (u) => siteUrl + "/" + u.replace(/^\.?\//, "");

const NOSCRIPT = /<noscript>[\s\S]*?<\/noscript>/;
const link = (href, text) => `<a href="${esc(href)}">${esc(text)}</a>`;

// Plain-HTML list of every page and project, included on every page.
function siteIndex() {
  const sections = [...new Set(projects.map((p) => p.section))];
  const lists = sections
    .map((sec) => {
      const items = projects
        .filter((p) => p.section === sec)
        .map((p) => `<li>${link(`/projects/${p.slug}`, p.title)}</li>`)
        .join("");
      return `<h3>${esc(sectionMap[sec].title)}</h3><ul>${items}</ul>`;
    })
    .join("");
  return `<nav>${link("/", "Home")} · ${link("/portfolios", "Portfolio")} · ${link("/experience", "Experience & Publications")} · ${link("/misc", "Gallery & Skills")} · ${link("/contact", "Contact")}</nav>
      <h2>Projects by Rafay Ahmad (Bonevane)</h2>${lists}`;
}

// Puts a page's readable content in the raw HTML twice: hidden inside
// <div id="root">, where crawlers read it and React replaces it on mount, and
// in <noscript> for visitors without JavaScript.
function withContent(html, content) {
  if (!html.includes('<div id="root"></div>')) throw new Error("seoPages: empty #root not found");
  if (!NOSCRIPT.test(html)) throw new Error("seoPages: <noscript> not found");
  const body = `<main>${content}</main>
      ${siteIndex()}`;
  return html
    .replace(NOSCRIPT, () => `<noscript>
      <div style="font-family: sans-serif; padding: 2rem; color: #cec9c9; background: #000">
      ${body}
      </div>
    </noscript>`)
    .replace('<div id="root"></div>', () => `<div id="root"><div class="prerender" style="display: none">
      ${body}
    </div></div>`);
}

function withJsonLd(html, data) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return html.replace("</head>", () => `  <script type="application/ld+json">${json}</script>\n  </head>`);
}

const profileLinks = `<p>Find me on ${[
  ["https://github.com/bonevane", "GitHub"],
  ["https://linkedin.com/in/rafay-ahmad", "LinkedIn"],
  ["https://scholar.google.com/citations?user=ca8uq2cAAAAJ", "Google Scholar"],
  ["https://orcid.org/0009-0008-3058-1965", "ORCID"],
  ["https://x.com/Bonevane_", "X"],
  ["https://youtube.com/@bonevane", "YouTube"],
  ["https://instagram.com/rafay_ahmad44", "Instagram"],
  ["https://bonevane.itch.io", "itch.io"],
].map(([href, text]) => link(href, text)).join(", ")}.</p>`;

const pageContent = {
  Home: `<h1>Rafay Ahmad</h1><p>${esc(seo.Home.description)}</p>${profileLinks}`,
  Portfolios: `<h1>Portfolio</h1><p>${esc(seo.Portfolios.description)}</p>`,
  Experience: `<h1>Rafay Ahmad: Experience &amp; Publications</h1>${experiences
    .map((e) => `<h2>${esc(e.title)}</h2><p>${esc(e.organization)} · ${esc(e.year)}</p><p>${esc(e.description)}</p>${
      e.publication ? `<p>Publication: ${link(e.publication.url, e.publication.title)}</p>` : ""
    }`)
    .join("")}`,
  Misc: `<h1>Gallery &amp; Skills</h1><p>${esc(seo.Misc.description)}</p>`,
  Contact: `<h1>Contact</h1><p>${esc(seo.Contact.description)}</p>${profileLinks}`,
};

// Extra <head>/<noscript> content for a project page: a CreativeWork for
// search engines, and readable text for crawlers that don't run JavaScript.
function projectPage(template, card) {
  const entry = projectSeo(card);
  let html = pageFor(template, entry);

  const images = card.media.filter((m) => m.type === "image").map((m) => absUrl(m.url));
  const video = card.media.find((m) => m.type === "video");
  const ld = {
    "@type": "CreativeWork",
    name: card.title,
    description: card.longDescription || entry.description,
    url: siteUrl + entry.path,
    image: images.length ? images : entry.image.url,
    keywords: card.tags.join(", "),
    genre: card.section.replace("_", " "),
    author: { "@id": `${siteUrl}/#person` },
    isPartOf: { "@id": `${siteUrl}/#website` },
  };
  if (card.code) ld.codeRepository = card.code;
  if (card.live) ld.sameAs = card.live;
  if (video) {
    // Google rejects a video without an upload date.
    if (!video.uploadDate) throw new Error(`seoPages: ${card.slug} has a video with no uploadDate`);
    ld.video = {
      "@type": "VideoObject",
      name: card.title,
      description: entry.description,
      contentUrl: absUrl(video.url),
      thumbnailUrl: entry.image.url,
      uploadDate: video.uploadDate,
    };
  }
  html = withJsonLd(html, ld);

  const links = [
    card.live && link(card.live, "Live"),
    card.code && link(card.code, "Code"),
    link("/portfolios", "All projects"),
  ].filter(Boolean).join(" · ");
  return withContent(
    html,
    `<h1>${esc(card.title)}</h1><p>${esc(card.longDescription || entry.description)}</p><p>${card.tags.map(esc).join(", ")}</p><p>${links}</p><p>By ${link("/", "Rafay Ahmad (Bonevane)")}.</p>`
  );
}

// No <lastmod>: the build can't tell which pages really changed, and stamping
// them all with the build date teaches Google to ignore the field.
function sitemap() {
  const abs = (u) => siteUrl + "/" + u.replace(/^\.?\//, "");
  const projectImages = [...new Set(cards.map((c) => c.thumbnail).filter(Boolean))];
  const galleryImages = [...picsLeft, ...picsRight].map((p) => p.url);
  const images = {
    "/portfolios": projectImages,
    "/misc": galleryImages,
  };
  const pages = Object.values(seo)
    .filter((e) => e.path)
    .map((e) => {
      const imgs = (images[e.path] || [])
        .map((u) => `\n    <image:image><image:loc>${esc(abs(u))}</image:loc></image:image>`)
        .join("");
      return `  <url>\n    <loc>${siteUrl}${e.path}</loc>${imgs}\n  </url>`;
    });
  const projectUrls = projects.map((p) => {
    const imgs = [...new Set([p.thumbnail, ...p.media.filter((m) => m.type === "image").map((m) => m.url)])]
      .filter(Boolean)
      .map((u) => `\n    <image:image><image:loc>${esc(abs(u))}</image:loc></image:image>`)
      .join("");
    return `  <url>\n    <loc>${siteUrl}/projects/${p.slug}</loc>${imgs}\n  </url>`;
  });
  const urls = [...pages, ...projectUrls].join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

export default function seoPages() {
  let outDir;
  return {
    name: "seo-pages",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    // index.html uses %SITE_URL% so the address lives only in src/data/Site.js.
    transformIndexHtml(html) {
      return html.replaceAll("%SITE_URL%", siteUrl);
    },
    closeBundle() {
      if (!outDir || this.meta?.watchMode) return;
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const write = (file, html) => fs.writeFileSync(path.join(outDir, file), html);

      const home = withJsonLd(pageFor(template, seo.Home), {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: `${siteUrl}/`,
        name: seo.Home.title,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#person` },
      });
      write("index.html", withContent(home, pageContent.Home));
      // /home is redirected to "/" in vercel.json, so it needs no file.
      for (const key of ["Portfolios", "Experience", "Misc", "Contact"]) {
        write(`${seo[key].path.slice(1)}.html`, withContent(pageFor(template, seo[key]), pageContent[key]));
      }
      write("404.html", pageFor(template, seo[404]));
      fs.mkdirSync(path.join(outDir, "projects"), { recursive: true });
      for (const card of projects) {
        write(`projects/${card.slug}.html`, projectPage(template, card));
      }
      write("sitemap.xml", sitemap());
      write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
    },
  };
}
