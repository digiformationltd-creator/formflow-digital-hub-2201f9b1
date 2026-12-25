#!/usr/bin/env node
// Generates crawlable route shells after the Vite build. The React app still
// hydrates/replaces #root at runtime, but bots and link unfurlers receive a
// route-specific title, description, canonical, hreflang, JSON-LD and H1 in
// the initial HTML response.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const SITE = "https://www.digiformation.co.uk";
const SITEMAP = path.join(ROOT, "public", "sitemap.xml");

const PRIVATE_PREFIXES = [
  "/auth",
  "/reset-password",
  "/dashboard",
  "/admin",
  "/checkout",
  "/unsubscribe",
  "/client-area",
];

const CORE = {
  "/": ["UK & US Company Formation, Compliance & Software | DigiFormation", "Launch and manage your business across borders with UK and US company formation, compliance support, payment guidance and custom software.", "UK & US Company Formation, Compliance & Business Software"],
  "/id-verification": ["Companies House ID Verification | Personal Code Help | DigiFormation", "Get guided support with Companies House ID verification and your personal code. Clear steps for UK directors, PSCs and non-resident founders.", "Companies House ID Verification"],
  "/uk-services/ltd-id-verification": ["UK LTD Director & PSC ID Verification Service | DigiFormation", "Complete UK LTD director and PSC identity verification under ECCTA rules. Fast guided checks, document support and personal code assistance.", "UK LTD Director & PSC ID Verification Service"],
  "/about": ["About DigiFormation | Company Formation & Business Technology", "Learn about DigiFormation, its services, operating approach and practical support for UK, Pakistan and international founders.", "About DigiFormation Ltd"],
  "/linktree": ["DigiFormation LTD | Official Links & Services Hub", "UK & USA company formation, international banking setup, corporate compliance, bespoke websites, and intelligent business software. Founded by Muhammad Haroon.", "DigiFormation Ltd — Official Links & Services"],
  "/link": ["DigiFormation LTD | Official Links & Services Hub", "UK & USA company formation, international banking setup, corporate compliance, bespoke websites, and intelligent business software. Founded by Muhammad Haroon.", "DigiFormation Ltd — Official Links & Services"],
  "/link-tree": ["DigiFormation LTD | Official Links & Services Hub", "UK & USA company formation, international banking setup, corporate compliance, bespoke websites, and intelligent business software. Founded by Muhammad Haroon.", "DigiFormation Ltd — Official Links & Services"],
  "/links": ["DigiFormation LTD | Official Links & Services Hub", "UK & USA company formation, international banking setup, corporate compliance, bespoke websites, and intelligent business software. Founded by Muhammad Haroon.", "DigiFormation Ltd — Official Links & Services"],
  "/bio": ["DigiFormation LTD | Official Links & Services Hub", "UK & USA company formation, international banking setup, corporate compliance, bespoke websites, and intelligent business software. Founded by Muhammad Haroon.", "DigiFormation Ltd — Official Links & Services"],
  "/tree": ["DigiFormation LTD | Official Links & Services Hub", "UK & USA company formation, international banking setup, corporate compliance, bespoke websites, and intelligent business software. Founded by Muhammad Haroon.", "DigiFormation Ltd — Official Links & Services"],
  "/social": ["DigiFormation LTD | Official Links & Services Hub", "UK & USA company formation, international banking setup, corporate compliance, bespoke websites, and intelligent business software. Founded by Muhammad Haroon.", "DigiFormation Ltd — Official Links & Services"],
  "/socials": ["DigiFormation LTD | Official Links & Services Hub", "UK & USA company formation, international banking setup, corporate compliance, bespoke websites, and intelligent business software. Founded by Muhammad Haroon.", "DigiFormation Ltd — Official Links & Services"],
  "/contact": ["Contact DigiFormation | Get Company Setup Support", "Contact DigiFormation to discuss UK or US company formation, compliance support, payment setup or business technology services.", "Contact DigiFormation Ltd"],
  "/packages": ["DigiFormation Pricing & Service Packages", "Compare UK formation, registered office, compliance, US LLC and business technology services. Review inclusions, exclusions and current fees.", "Pricing & Service Packages"],
  "/faq": ["DigiFormation FAQs | Company Formation & Business Services", "Find answers about UK and US company formation, identity verification, compliance, payment setup and DigiFormation services.", "Frequently Asked Questions"],
  "/blog": ["Company Formation & Business Guides | DigiFormation", "Read practical guides on UK company formation, Companies House requirements, US LLCs, business payments and business technology.", "Company Formation & Business Guides"],
  "/insights": ["Business Setup Insights & Resources | DigiFormation", "Explore research and practical resources for international founders managing companies, payments and business technology.", "Business Setup Insights & Resources"],
  "/software-development": ["Software Development Services | Custom Software | DigiFormation", "Custom software development services, SaaS products, CRM/ERP systems, workflow automation and AI agents tailored to your business.", "Custom Software Development Services"],
  "/web-development": ["Ecommerce Website Development Services | Shopify & Custom | DigiFormation", "Ecommerce website development services and custom web builds for UK and international businesses, including Shopify stores, React sites and integrations.", "Ecommerce Website Development Services"],
  "/partners/bulk-uk-company-formation": ["Bulk UK Company Formation & B2B Partner Programme | DigiFormation", "Dedicated bulk UK company formation and compliance portal support for UK immigration consultants, law firms, accountants and professional advisers.", "Bulk UK Company Formation & B2B Partner Programme"],
  "/ai-automation": ["AI Automation Services & WhatsApp AI Agents | DigiFormation", "Automate customer support, lead qualification, CRM workflows and business operations with custom AI agents and Digi Biz OS.", "AI Automation Services & WhatsApp AI Agents"],
  "/digital-marketing-seo": ["Technical SEO, International SEO, AEO & GEO Services | DigiFormation", "Grow qualified organic traffic with technical SEO, ecommerce SEO, international SEO, AEO, GEO and GA4 conversion tracking.", "Technical SEO, AEO & GEO Services"],
  "/uk-shelf-companies": ["UK Shelf Companies for Sale | Ready-Made Companies & B2B Partners", "Buy UK shelf companies and ready-made limited companies through DigiFormation. B2B company supply, ownership transfers, Companies House filings and ongoing administration.", "UK Shelf Companies for Sale & B2B Company Supply Services"],
  "/uk-services": ["UK Company Services & Compliance Support | DigiFormation", "Explore UK company formation, registered office, identity verification and filing support for founders operating in the UK and overseas.", "UK Company Services & Compliance Support"],
  "/uk-services/uk-ltd-formation": ["Register a Company UK | UK Company Formation Service | DigiFormation", "Register a company in the UK from anywhere. Complete UK company formation service for residents and non-residents with ID verification and registered office support.", "Register a UK Limited Company — Formation Service"],
  "/uk-services/registered-office-address": ["Virtual Business Address UK | Registered Office | DigiFormation", "Explore a UK registered office and business address service, including mail-handling, scanning and forwarding options available.", "UK Registered Office & Virtual Business Address"],
  "/uk-services/uk-vat-registration": ["UK VAT Registration for Overseas Businesses | DigiFormation", "Understand whether your business needs UK VAT registration and get support with the applicable HMRC process and ongoing obligations.", "UK VAT Registration for Overseas Businesses"],
  "/uk-services/utr-codes": ["UK UTR Number & Corporation Tax Codes | DigiFormation", "Guidance on requesting and managing your UK company Unique Taxpayer Reference (UTR) and HMRC activation codes.", "UK UTR Number & HMRC Corporation Tax Codes"],
  "/uk-compliance": ["UK Company Compliance & Filing Services | DigiFormation", "Get support with UK company filings, annual accounts, confirmation statements and company record changes. Review scope, fees and deadlines.", "UK Company Compliance & Filing Services"],
  "/uk-compliance/annual-accounts-filing": ["UK Company Annual Accounts Filing | DigiFormation", "Get support preparing and filing eligible UK company annual accounts. Check requirements, deadlines, pricing and the information you need.", "UK Company Annual Accounts Filing Service"],
  "/uk-compliance/confirmation-statement": ["Confirmation Statement Filing | Companies House | DigiFormation", "Get help preparing and filing your Companies House confirmation statement. Check what is required, the due date and the current filing fee.", "Companies House Confirmation Statement Filing"],
  "/uk-compliance/ad01-form-post": ["File AD01 Form by Post — Address Change (£50) | DigiFormation", "Official AD01 postal filing service for UK LTDs (£50). Change your registered office address even without an authentication code or mail access.", "File AD01 Form by Post — Registered Office Change"],
  "/uk-compliance/company-name-change": ["UK Company Name Change Service | Companies House | DigiFormation", "Change your UK limited company name accurately with Companies House resolution and filing support.", "UK Limited Company Name Change Service"],
  "/uk-compliance/director-appoint-remove": ["Appoint or Remove a UK Company Director | DigiFormation", "File Companies House director appointments or terminations accurately for your UK limited company.", "Appoint or Remove a UK Company Director"],
  "/uk-compliance/psc-secretary-appoint-remove": ["PSC & Company Secretary Changes | Companies House | DigiFormation", "Update Persons with Significant Control (PSC) and company secretary records with Companies House.", "Update PSC & Company Secretary Records"],
  "/uk-compliance/shareholder-appoint-remove": ["UK Company Shareholder Changes & Share Updates | DigiFormation", "Update shareholder records and share allocations for your UK limited company with structured filing support.", "UK Company Shareholder Changes & Updates"],
  "/usa-services": ["US LLC, EIN & ITIN Services for Founders | DigiFormation", "Explore US LLC formation and eligible EIN or ITIN support for international founders, with clear service scope and ongoing obligations.", "US LLC, EIN & ITIN Services for International Founders"],
  "/usa-services/us-llc-formation": ["US LLC Formation for Non-Residents | Register a Company in USA | DigiFormation", "US LLC formation for non-US residents and guidance on how to register a company in the USA, including Delaware and Wyoming options, EIN and compliance support.", "US LLC Formation for Non-Residents"],
  "/usa-services/ein-number": ["How to Get an EIN Without an SSN | DigiFormation", "Learn how non-US applicants can request an EIN, what Form SS-4 involves and what information may be required by the IRS.", "EIN Registration Service for Non-US Applicants"],
  "/usa-services/itin-number": ["How to Get an ITIN | Non-US Applicant Guidance | DigiFormation", "Understand the ITIN application process, Form W-7 and document requirements for eligible applicants who do not qualify for an SSN.", "ITIN Application Assistance for Non-US Applicants"],
  "/banks-payment-solutions": ["Payment Gateway UK | Providers & International Solutions | DigiFormation", "Compare payment gateway UK options, payment gateway providers UK, and international payment systems for eligible UK companies. Approval depends on each provider.", "Payment Gateway UK & International Payment Solutions"],
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function json(value) {
  return JSON.stringify(value).replaceAll("<", "\\u003c");
}

function humanize(pathname) {
  const last = pathname.split("/").filter(Boolean).pop() || "DigiFormation";
  return last
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function parseBlogMetadata() {
  const blogFiles = [
    path.join(ROOT, "src", "data", "blog.ts"),
    path.join(ROOT, "src", "data", "cornerstoneArticles.ts"),
  ];
  const result = new Map();
  for (const f of blogFiles) {
    if (!fs.existsSync(f)) continue;
    const source = fs.readFileSync(f, "utf8");
    const regex = /slug:\s*["']([^"']+)["'][\s\S]*?title:\s*["']([^"']+)["'][\s\S]*?excerpt:\s*["']([^"']*)["'][\s\S]*?metaTitle:\s*["']([^"']+)["'][\s\S]*?metaDescription:\s*["']([^"']*)["']/g;
    for (const match of source.matchAll(regex)) {
      result.set(`/blog/${match[1]}`, {
        title: match[4] || match[2],
        description: match[5] || match[3],
        h1: match[2],
        type: "BlogPosting",
      });
    }
  }
  return result;
}

function parseInsightMetadata() {
  const source = fs.readFileSync(path.join(ROOT, "src", "data", "insights.ts"), "utf8");
  const result = new Map();
  const regex = /slug:\s*["']([^"']+)["'][\s\S]*?title:\s*["']([^"']+)["'][\s\S]*?metaTitle:\s*["']([^"']+)["'][\s\S]*?metaDescription:\s*["']([^"']*)["']/g;
  for (const match of source.matchAll(regex)) {
    result.set(`/insights/${match[1]}`, {
      title: match[3] || match[2],
      description: match[4],
      h1: match[2],
      type: "Article",
    });
  }
  return result;
}

function getMetadata(pathname, blogs, insights) {
  if (PRIVATE_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return {
      title: "DigiFormation Portal — Secure Client Area",
      description: "Secure login, dashboard and company filing portal for DigiFormation clients.",
      h1: "Client Portal",
      noindex: true,
    };
  }
  if (CORE[pathname]) {
    const [title, description, h1] = CORE[pathname];
    return { title, description, h1: h1 || humanize(pathname), type: "WebPage" };
  }
  if (blogs.has(pathname)) return blogs.get(pathname);
  if (insights.has(pathname)) return insights.get(pathname);
  return {
    title: `${humanize(pathname)} — DigiFormation`,
    description: `DigiFormation support for ${humanize(pathname).toLowerCase()} and international business setup.`,
    h1: humanize(pathname),
    type: "WebPage",
  };
}

function sitemapPaths() {
  const xml = fs.readFileSync(SITEMAP, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname.replace(/\/$/, "") || "/");
}

function removeDynamicHead(html) {
  return html
    .replace(/\s*<title>[\s\S]*?<\/title>/i, "")
    .replace(/\s*<meta\s+name=["']description["'][^>]*>/gi, "")
    .replace(/\s*<meta\s+name=["']robots["'][^>]*>/gi, "")
    .replace(/\s*<meta\s+name=["']googlebot["'][^>]*>/gi, "")
    .replace(/\s*<link\s+rel=["']canonical["'][^>]*>/gi, "")
    .replace(/\s*<link\s+rel=["']alternate["'][^>]*>/gi, "")
    .replace(/\s*<meta\s+property=["']og:[^"']+["'][^>]*>/gi, "")
    .replace(/\s*<meta\s+name=["']twitter:[^"']+["'][^>]*>/gi, "")
    .replace(/\s*<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, "");
}

function buildHtml(template, pathname, metadata) {
  const canonical = `${SITE}${pathname === "/" ? "/" : pathname}`;
  const robots = metadata.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large";
  const entityGraph = fs.readFileSync(path.join(ROOT, "index.html"), "utf8").match(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i)?.[1];
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": metadata.type || "WebPage",
      name: metadata.title,
      description: metadata.description,
      url: canonical,
      isPartOf: { "@type": "WebSite", name: "DigiFormation", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: pathname === "/" ? [] : pathname.split("/").filter(Boolean).map((part, index, parts) => ({
        "@type": "ListItem", position: index + 1, name: humanize(part), item: `${SITE}/${parts.slice(0, index + 1).join("/")}`,
      })),
    },
  ];
  if (metadata.type === "BlogPosting") schema[0].headline = metadata.h1;
  const head = [
    `<title>${escapeHtml(metadata.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metadata.description)}">`,
    `<meta name="robots" content="${robots}">`,
    `<meta name="googlebot" content="${robots}">`,
    `<link rel="canonical" href="${escapeHtml(canonical)}">`,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(canonical)}">`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}">`,
    `<meta property="og:title" content="${escapeHtml(metadata.title)}">`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}">`,
    `<meta property="og:type" content="${metadata.type === "BlogPosting" ? "article" : "website"}">`,
    `<meta property="og:url" content="${escapeHtml(canonical)}">`,
    `<meta property="og:site_name" content="DigiFormation">`,
    `<meta property="og:image" content="${SITE}/favicon-512.png">`,
    `<meta property="og:image:alt" content="DigiFormation company logo">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}">`,
    `<meta name="twitter:image" content="${SITE}/favicon-512.png">`,
    ...(entityGraph ? [`<script id="ldjson-global" type="application/ld+json">${entityGraph}</script>`] : []),
    `<script id="ldjson-page" type="application/ld+json">${json(schema[0])}</script>`,
    `<script id="ldjson-breadcrumbs" type="application/ld+json">${json(schema[1])}</script>`,
  ].join("\n    ");
  const staticBody = `<main data-seo-prerender="true"><h1>${escapeHtml(metadata.h1)}</h1><p>${escapeHtml(metadata.description)}</p></main>`;
  return removeDynamicHead(template)
    .replace("</head>", `    ${head}\n  </head>`)
    .replace(/<div id="root"[^>]*>[\s\S]*?<\/div>/i, `<div id="root">${staticBody}</div>`);
}

function writeRoute(pathname, html) {
  if (pathname === "/") {
    fs.writeFileSync(path.join(DIST, "index.html"), html);
    return;
  }
  const output = path.join(DIST, pathname.replace(/^\//, ""), "index.html");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, html);
}

function main() {
  if (!fs.existsSync(path.join(DIST, "index.html"))) throw new Error("dist/index.html missing; run vite build first");
  const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
  const blogs = parseBlogMetadata();
  const insights = parseInsightMetadata();
  const paths = [...new Set([...sitemapPaths(), ...Object.keys(CORE), ...PRIVATE_PREFIXES])];
  for (const pathname of paths) writeRoute(pathname, buildHtml(template, pathname, getMetadata(pathname, blogs, insights)));
  console.log(`✓ prerendered ${paths.length} route shells (${blogs.size} blog metadata records, ${insights.size} insight records)`);
}

main();
