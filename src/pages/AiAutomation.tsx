import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { useSeo } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Bot, Workflow, MessageCircle, ArrowRight, CheckCircle2, Cpu } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/923164467464?text=Hi%20DigiFormation%2C%20I%20would%20like%20to%20discuss%20AI%20Automation%20%26%20WhatsApp%20AI%20Agents.";

export default function AiAutomation() {
  useSeo({
    title: "AI Automation Services & WhatsApp AI Agents | DigiFormation",
    description:
      "Automate customer support, lead qualification, CRM workflows and business operations with custom AI agents and Digi Biz OS.",
    canonical: "https://www.digiformation.co.uk/ai-automation",
  });

  return (
    <Layout>
      <section className="relative py-20 md:py-28 border-b border-border/50 bg-gradient-to-b from-background via-background to-muted/20">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary mb-6">
            <Bot className="h-3.5 w-3.5" />
            AI &amp; Workflow Automation
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            AI Automation Services &amp; WhatsApp AI Agents
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Replace repetitive manual follow-ups, support chats, and operational bottlenecks with custom AI agents, CRM workflows, and Digi Biz OS business automation tailored to your team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="gap-2">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Discuss AI Automation
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link to="/software-development">
                Explore Custom Software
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
                icon: MessageCircle,
                title: "WhatsApp AI Support Agents",
                desc: "Automate FAQ replies, order status enquiries, lead qualification, and human handoff around the clock.",
              },
              {
                icon: Workflow,
                title: "CRM & Sales Follow-Up Flows",
                desc: "Capture leads from your website, trigger instant follow-ups, track pipeline status, and reduce missed enquiries.",
              },
              {
                icon: Cpu,
                title: "Digi Biz OS Integration",
                desc: "Connect invoicing, client portals, inventory, and internal workflows inside one structured operating system.",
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
            <h2 className="text-xl font-semibold mb-4">Practical Automation Use Cases</h2>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
              {[
                "24/7 website & WhatsApp customer support triage",
                "Lead qualification and appointment booking automation",
                "E-commerce order & inventory alert workflows",
                "Document intake and invoice reminder pipelines",
                "Multi-channel CRM syncing and reporting dashboards",
                "30-Day Digi Biz OS Free Trial onboarding",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap gap-3 justify-center text-sm">
            <Link to="/software-development" className="text-primary hover:underline">Custom Software Development →</Link>
            <Link to="/web-development" className="text-primary hover:underline">Web &amp; Ecommerce Development →</Link>
            <Link to="/contact" className="text-primary hover:underline">Book a Consultation →</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
