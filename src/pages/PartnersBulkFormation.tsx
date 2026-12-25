import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useSeo } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Building2, CheckCircle2, ArrowRight, ShieldCheck, Users, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/923164467464?text=Hi%20DigiFormation%2C%20I%20would%20like%20to%20discuss%20Bulk%20UK%20Company%20Formation%20%26%20B2B%20Partnership.";

export default function PartnersBulkFormation() {
  useSeo({
    title: "Bulk UK Company Formation & B2B Partner Programme | DigiFormation",
    description:
      "Dedicated bulk UK company formation and compliance portal support for UK immigration consultants, law firms, accountants and professional advisers.",
    canonical: "https://www.digiformation.co.uk/partners/bulk-uk-company-formation",
  });

  return (
    <Layout>
      <section className="relative py-20 md:py-28 border-b border-border/50 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary mb-6">
            <Users className="h-3.5 w-3.5" />
            B2B Partner Programme
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Bulk UK Company Formation &amp; B2B Partner Programme
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Built for UK immigration consultants, law firms, accountancy practices, and professional advisers who manage multiple UK limited company incorporations and ongoing compliance under one partner account.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="gap-2">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Request Partner Onboarding
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link to="/contact">
                Submit B2B Enquiry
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
                icon: Building2,
                title: "Isolated Client Workspaces",
                desc: "Every order placed under your partner email creates a separate client record so each end client's company, filings, and documents stay clearly organized.",
              },
              {
                icon: ShieldCheck,
                title: "Compliance & ID Verification",
                desc: "Structured support for Companies House identity verification, registered office administration, confirmation statements, and annual accounts coordination.",
              },
              {
                icon: Users,
                title: "Dedicated Partner Support",
                desc: "Direct WhatsApp and email coordination for repeat and batch submissions, with transparent scope and clear handover documentation.",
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
            <h2 className="text-xl font-semibold mb-4">Who This Programme Supports</h2>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
              {[
                "UK immigration advisory firms & consultants",
                "Business immigration & corporate law firms",
                "Accountancy & bookkeeping practices",
                "E-commerce & entrepreneur training agencies",
                "Corporate service providers needing UK filings",
                "Advisers managing multi-company portfolios",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-muted-foreground border-t border-border/60 pt-4">
              <strong>Compliance Notice:</strong> DigiFormation provides administrative company formation and compliance support only. Incorporating a UK company does not guarantee any visa, immigration approval, sponsorship licence, or third-party bank account approval. All directors and PSCs remain subject to UK Companies House identity verification and applicable AML/KYC checks.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 justify-center text-sm">
            <Link to="/uk-services/uk-ltd-formation" className="text-primary hover:underline">UK LTD Formation →</Link>
            <Link to="/id-verification" className="text-primary hover:underline">Companies House ID Verification →</Link>
            <Link to="/uk-compliance" className="text-primary hover:underline">UK Compliance Services →</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
