import { Link } from "react-router-dom";
import { Building2, UserCheck, Briefcase, Mail, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const addressServices = [
  {
    icon: Building2,
    title: "Registered Office Address",
    description:
      "For UK limited companies that need an appropriate registered office address for Companies House and official statutory correspondence.",
  },
  {
    icon: UserCheck,
    title: "Director Service Address",
    description:
      "A service address option for company directors who need an address for official correspondence and public company records.",
  },
  {
    icon: Briefcase,
    title: "UK Business Address",
    description:
      "A professional UK business address option for companies looking to establish a credible business presence in the United Kingdom.",
  },
  {
    icon: Mail,
    title: "Mail Handling & Forwarding",
    description:
      "Mail receiving, handling, scanning, and forwarding support available according to the selected address service package.",
  },
  {
    icon: MapPin,
    title: "UK Company Trading Address",
    description:
      "A trading address represents your business's operating or trading location and is separate from a registered office address. Relevant when payment providers such as Wise, PayPal, and Payoneer request business address details or supporting documentation where applicable.",
    featured: true,
  },
];

const UkBusinessAddressSection = () => (
  <section
    id="uk-business-address-services"
    aria-labelledby="uk-business-address-heading"
    className="py-16 md:py-24 relative"
  >
    <div className="container mx-auto px-4 max-w-6xl">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary mb-4">
          <MapPin className="w-3.5 h-3.5" />
          UK Address Solutions
        </div>
        <h2
          id="uk-business-address-heading"
          className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-4"
        >
          UK Business Address Services
        </h2>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
          Get a professional UK business address for your company, directors and business operations. Choose from registered office, director service, trading and business address options, with mail handling and forwarding support.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {addressServices.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className={`glass rounded-2xl border p-6 flex flex-col gap-3 transition-colors ${
                item.featured
                  ? "border-primary/40 bg-primary/5 md:col-span-2 lg:col-span-2"
                  : "border-border/60"
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary grid place-items-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
              {item.featured && (
                <p className="text-xs text-muted-foreground/90 border-t border-border/50 pt-3 mt-1">
                  Provider verification requirements and approval depend solely on Wise, PayPal, Payoneer, or each respective provider&apos;s own policies. Address documentation does not guarantee account approval.
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="text-center mt-10">
        <Button asChild size="lg" variant="hero" className="rounded-full gap-2">
          <Link to="/uk-services/registered-office-address">
            Explore UK Address Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </div>
    </div>
  </section>
);

export default UkBusinessAddressSection;
