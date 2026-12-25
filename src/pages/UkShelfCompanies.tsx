import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useSeo } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import {
  Building2,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  MessageCircle,
  RefreshCw,
  Globe,
  Users,
  FileCheck2,
  HelpCircle,
} from "lucide-react";

const WHATSAPP_BASE = "https://wa.me/923164467464?text=";
const waLink = (msg: string) => `${WHATSAPP_BASE}${encodeURIComponent(msg)}`;

const faqs = [
  {
    q: "What is a UK shelf company?",
    a: "A UK shelf company (also called a ready-made or off-the-shelf limited company) is a private limited company that was previously incorporated with Companies House and kept dormant or inactive until acquired by an eligible buyer.",
  },
  {
    q: "Can I buy a shelf company in the UK?",
    a: "Yes, eligible buyers can acquire a ready-made UK limited company subject to availability, buyer due diligence, AML/KYC verification, and completion of the required ownership transfer and Companies House updates.",
  },
  {
    q: "What is the difference between a shelf company and a newly formed company?",
    a: "A newly formed company is incorporated fresh with a new incorporation date and your chosen name. A shelf company already exists with an earlier incorporation date. Age alone does not establish trading history, revenue, creditworthiness, or banking history.",
  },
  {
    q: "Can a shelf company name be changed?",
    a: "Yes. Subject to Companies House name availability and restricted-word rules, we can coordinate the required resolution and name-change filing after ownership is transferred.",
  },
  {
    q: "Can directors, PSCs, and shareholders be changed?",
    a: "Yes. Share ownership transfers are completed using internal company records and share transfer documentation, while director appointments, resignations, and PSC updates are filed with Companies House where required.",
  },
  {
    q: "What is involved in transferring ownership?",
    a: "A transfer typically involves verifying buyer and beneficial owner details, executing share transfer documentation, updating internal statutory registers, filing director/PSC changes with Companies House, and updating the registered office or confirmation statement where required.",
  },
  {
    q: "Can DigiFormation supply multiple companies to an agency?",
    a: "Yes. We support recurring and bulk B2B company supply requirements for UK immigration consultancies, business-support agencies, and intermediaries, alongside ongoing administrative and compliance support.",
  },
  {
    q: "Can DigiFormation manage confirmation statements and ongoing filings?",
    a: "Yes. We offer confirmation statement filing, annual accounts coordination, director/PSC updates, registered office services, and related Companies House administration.",
  },
  {
    q: "Can DigiFormation provide a website with a company?",
    a: "Yes. Website development, business email guidance, branding support, and custom software are available as separate services that can be combined with company supply when required.",
  },
  {
    q: "What information is required before a company transfer?",
    a: "Buyers must provide identification and verification details for incoming directors, shareholders, and Persons with Significant Control (PSCs), plus confirmation of the proposed company name, registered office, and SIC/business activity.",
  },
  {
    q: "Does buying a shelf company guarantee a business bank account?",
    a: "No. Business banks and payment providers independently assess each application based on their own KYC, underwriting, and eligibility criteria.",
  },
  {
    q: "Does buying a shelf company guarantee a UK visa or sponsor licence?",
    a: "No. Company formation or purchase is strictly an administrative corporate service. It is not immigration advice and does not guarantee any UK visa, Home Office approval, sponsor licence, or employment outcome.",
  },
];

export default function UkShelfCompanies() {
  useSeo({
    title: "UK Shelf Companies for Sale | Ready-Made Companies & B2B Partners",
    description:
      "Buy UK shelf companies and ready-made limited companies through DigiFormation. B2B company supply, ownership transfers, Companies House filings and ongoing administration.",
    canonical: "https://www.digiformation.co.uk/uk-shelf-companies",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  });

  return (
    <Layout>
      {/* Section A — Hero */}
      <section className="relative py-16 md:py-24 border-b border-border/50 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary mb-6">
            <Building2 className="h-3.5 w-3.5" />
            Ready-Made UK Companies &amp; B2B Partner Supply
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            UK Shelf Companies for Sale &amp; B2B Company Supply Services
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Buy an off-the-shelf UK limited company through DigiFormation — supporting both individual eligible buyers and recurring B2B supply for immigration consultancies, business-support agencies, and intermediaries. Complete ownership transfer, Companies House filings, and ongoing company administration under one roof.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="gap-2">
              <a
                href={waLink("Hi DigiFormation, I would like to discuss UK shelf company requirements.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Discuss Your Company Requirements
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link to="/contact">
                Become a B2B Partner
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-16 space-y-16">
        {/* Section B — What Is a UK Shelf Company? */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">What Is a UK Shelf Company?</h2>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-muted-foreground leading-relaxed">
            <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
              <p>
                A <strong className="text-foreground">shelf company in the UK</strong> (also known as a <strong className="text-foreground">ready-made limited company</strong> or <strong className="text-foreground">off-the-shelf limited company</strong>) is a company that has already been incorporated with Companies House and kept dormant or inactive until acquired by an eligible buyer.
              </p>
              <p>
                Unlike a newly incorporated company formed from scratch today, an off-the-shelf company UK option carries an earlier incorporation date. Before taking ownership, buyers should always review the company number, incorporation date, filing status, and statutory records.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-muted/30 p-6 space-y-3">
              <h3 className="text-base font-semibold text-foreground">What Company Age Does — and Does Not — Mean</h3>
              <p>
                Company age only reflects the date the entity was incorporated. It does <strong className="text-foreground">not</strong> automatically establish trading history, revenue, creditworthiness, licences, contracts, or banking history.
              </p>
              <p>
                Every purchase is subject to availability, buyer due diligence, and applicable UK identity verification and AML checks.
              </p>
            </div>
          </div>
        </section>

        {/* Section C — Ready-Made Companies for Sale */}
        <section>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">UK Shelf Companies for Sale &amp; Supply Scope</h2>
          <p className="text-sm text-muted-foreground mb-6 max-w-3xl">
            Whether you need a single ready-made company or ongoing access to multiple companies for your clients, availability and eligibility are confirmed before any transfer begins.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Availability check for ready-made companies",
              "Incorporation details & filing status review",
              "Buyer & beneficial owner due diligence",
              "Share transfer & ownership handover support",
              "Director & PSC record updates",
              "Company name change & confirmation statement filings",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2.5 rounded-xl border border-border bg-card p-4 text-sm">
                <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section D — B2B Partner Model */}
        <section className="rounded-2xl border border-border bg-muted/20 p-6 md:p-10">
          <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-3">
            <Users className="h-4 w-4" />
            For Agencies &amp; Intermediaries
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            B2B Shelf Company Supply for Immigration Consultancies &amp; Agencies
          </h2>
          <p className="text-sm text-muted-foreground max-w-3xl mb-6">
            DigiFormation acts as a long-term company supply and administration partner for UK immigration consultancies, visa and business-support agencies, recruitment firms, and intermediaries that regularly need UK limited companies for their clients.
          </p>
          <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            {[
              "1. Agency submits single or bulk company requirements.",
              "2. Availability, company type, and filing status are checked.",
              "3. Buyer/owner details are collected and verified (KYC/AML).",
              "4. Transfer, Companies House updates, and handover are completed.",
            ].map((step) => (
              <li key={step} className="rounded-xl border border-border bg-card p-4 font-medium">
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild className="gap-2">
              <a
                href={waLink("Hi DigiFormation, we are an agency interested in recurring/bulk UK shelf companies.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Request Multiple Companies
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link to="/partners/bulk-uk-company-formation">View B2B Partner Programme →</Link>
            </Button>
          </div>
        </section>

        {/* Section E & F — Transfers & Name Change */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <RefreshCw className="h-5 w-5" />
              <h2 className="text-xl font-bold text-foreground">Company Ownership Transfer &amp; Administration</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Transferring a ready-made company involves both <strong className="text-foreground">internal company records</strong> (share transfer documentation and statutory registers) and <strong className="text-foreground">Companies House notifications</strong> where applicable.
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Share ownership transfer documentation</li>
              <li>• Director appointment &amp; resignation filings</li>
              <li>• PSC (Persons with Significant Control) updates</li>
              <li>• Registered office &amp; confirmation statement filings</li>
              <li>• Annual accounts coordination &amp; record updates</li>
            </ul>
            <Button asChild variant="outline" size="sm">
              <Link to="/uk-compliance">Explore UK Compliance Services →</Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <FileCheck2 className="h-5 w-5" />
              <h2 className="text-xl font-bold text-foreground">Company Name Change &amp; Business Customisation</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Once transferred, a buyer may request a company name change and related administrative updates to match the intended business activity.
            </p>
            <p className="text-sm text-muted-foreground bg-muted/40 rounded-xl p-4 border border-border/60">
              <strong className="text-foreground">Illustrative Example:</strong> An agency may need an available dormant company adapted for a client&apos;s intended courier or delivery business. DigiFormation can check name availability and handle the administrative name-change filing. This does <strong className="text-foreground">not</strong> mean the company already operates as a courier business or holds existing customers, contracts, trading records, or licences.
            </p>
            <Button asChild variant="outline" size="sm">
              <Link to="/uk-compliance/company-name-change">Company Name Change Service →</Link>
            </Button>
          </div>
        </section>

        {/* Section G & H — Website Setup & Ongoing Management */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <Globe className="h-5 w-5" />
              <h2 className="text-xl font-bold text-foreground">Website &amp; Digital Business Setup Support</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Available as separate add-on services alongside company supply:
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Business &amp; e-commerce website development</li>
              <li>• Domain &amp; business email setup guidance</li>
              <li>• Content, branding &amp; digital launch support</li>
              <li>• Custom software &amp; operational tools where required</li>
            </ul>
            <Button asChild variant="outline" size="sm">
              <Link to="/web-development">Explore Web Development →</Link>
            </Button>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary font-semibold">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="text-xl font-bold text-foreground">Ongoing Company Management</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Post-handover administrative support for partners and end clients:
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Confirmation statement preparation &amp; filing</li>
              <li>• Annual accounts coordination</li>
              <li>• Registered office address support</li>
              <li>• Director, PSC &amp; compliance reminders</li>
            </ul>
            <Button asChild variant="outline" size="sm">
              <Link to="/uk-services/registered-office-address">Registered Office Services →</Link>
            </Button>
          </div>
        </section>

        {/* Compliance Disclaimer */}
        <section className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-6 text-sm space-y-3">
          <h2 className="text-base font-bold text-foreground">Important Immigration, Legal &amp; Compliance Disclaimer</h2>
          <p className="text-muted-foreground leading-relaxed">
            DigiFormation Ltd provides administrative company formation, shelf company supply coordination, ownership transfer documentation support, and Companies House filing services. <strong>DigiFormation is not an immigration consultancy, law firm, or Home Office representative</strong>, and has no official partnership or endorsement from the Home Office.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Buying a shelf company or older UK limited company does <strong>not</strong> guarantee any UK visa, immigration eligibility, Skilled Worker sponsor licence, employment outcome, or business bank account approval. All sponsorship and employment requirements must be satisfied independently under current UK law.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs pt-2">
            <a href="https://www.gov.uk/uk-visa-sponsorship-employers" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">GOV.UK: Visa Sponsorship for Employers</a>
            <a href="https://www.gov.uk/government/publications/sponsor-a-skilled-worker" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">GOV.UK: Sponsor a Skilled Worker</a>
            <a href="https://www.gov.uk/make-changes-to-your-limited-company" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">GOV.UK: Make Changes to a Limited Company</a>
            <a href="https://www.gov.uk/guidance/filing-your-companies-house-information-online" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">GOV.UK: Filing Companies House Information</a>
          </div>
        </section>

        {/* Section J — FAQs */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle className="h-5 w-5 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold">Frequently Asked Questions</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-border bg-card p-5 space-y-2">
                <h3 className="font-semibold text-sm text-foreground">{faq.q}</h3>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final Conversion CTA */}
        <section className="rounded-2xl border border-primary/30 bg-primary/5 p-8 md:p-10 text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold">Ready to Discuss Your UK Shelf Company Requirements?</h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Contact DigiFormation for current availability, single or recurring agency company supply, ownership transfer support, or a new UK limited company formation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button asChild size="lg" className="gap-2">
              <a
                href={waLink("Hi DigiFormation, I would like to request UK shelf company availability & transfer support.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Request Company Transfer Support
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/contact">Contact DigiFormation</Link>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-xs pt-4 text-muted-foreground">
            <Link to="/uk-services/uk-ltd-formation" className="hover:text-primary underline underline-offset-4">New UK LTD Formation</Link>
            <Link to="/uk-services" className="hover:text-primary underline underline-offset-4">All UK Company Services</Link>
            <Link to="/uk-compliance/annual-accounts-filing" className="hover:text-primary underline underline-offset-4">Annual Accounts Filing</Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}
