import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useSeo } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Search, BarChart3, Globe2, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/923164467464?text=Hi%20DigiFormation%2C%20I%20would%20like%20to%20request%20an%20SEO%20%26%20Analytics%20audit.";

export default function DigitalMarketingSeo() {
  useSeo({
    title: "Technical SEO, International SEO, AEO & GEO Services | DigiFormation",
    description:
      "Grow qualified organic traffic with technical SEO, ecommerce SEO, international SEO, AEO, GEO and GA4 conversion tracking.",
    canonical: "https://www.digiformation.co.uk/digital-marketing-seo",
  });

  return (
    <Layout>
      <section className="relative py-20 md:py-28 border-b border-border/50 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary mb-6">
            <Search className="h-3.5 w-3.5" />
            Search &amp; Analytics Growth
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Technical SEO, AEO &amp; GEO Services
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Practical, evidence-based search optimization built to turn Google Search and AI search visibility into qualified enquiries — supported by clean GA4, Search Console, and conversion tracking.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="gap-2">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Request an SEO Audit
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link to="/contact">
                Contact Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Search,
                title: "Technical & On-Page SEO",
                desc: "Crawlability, sitemaps, canonical hygiene, structured data, prerendering checks, H1/meta alignment, and internal linking.",
              },
              {
                icon: Globe2,
                title: "International SEO, AEO & GEO",
                desc: "Search-intent mapping for UK and international markets, structured answers for featured snippets, and clear entity signals for AI search.",
              },
              {
                icon: BarChart3,
                title: "GA4 & Conversion Tracking",
                desc: "Accurate setup of WhatsApp, phone, email, form, and checkout events so you can measure real enquiries rather than vanity clicks.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <item.icon className="h-7 w-7 text-primary mb-4" />
                <h2 className="text-lg font-semibold mb-2">{item.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-border bg-muted/30 p-6 md:p-8">
            <h2 className="text-xl font-semibold mb-4">What We Deliver</h2>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
              {[
                "Full technical SEO & indexing audits",
                "High-intent keyword research & URL mapping",
                "How-To & commercial topic cluster planning",
                "E-commerce & Shopify on-page optimization",
                "GA4 Key Events & Search Console reporting",
                "Clear, realistic growth priorities without gimmicks",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-muted-foreground border-t border-border/60 pt-4">
              <strong>Transparency Note:</strong> No SEO provider can guarantee specific #1 Google rankings, AI Overview citations, or revenue outcomes. We focus on verified technical hygiene, genuine search intent, useful content, and accurate enquiry tracking.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 justify-center text-sm">
            <Link to="/web-development" className="text-primary hover:underline">Web &amp; Ecommerce Development →</Link>
            <Link to="/ai-automation" className="text-primary hover:underline">AI Automation Services →</Link>
            <Link to="/packages" className="text-primary hover:underline">View Packages →</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
