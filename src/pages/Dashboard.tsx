import { useSeo } from "@/lib/seo";
import type { ClientOrder, ClientSubscription, ClientWalletTransaction, ClientTicket, ManagedClientRow, ManagedClientInsert, ClientDocument, ClientInvoice } from '@/lib/client-models';
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { recoverSession } from "@/lib/auth/session";
import type { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  CalendarDays, ShoppingBag, Wallet, Building2, FileText, UserCog,
  MapPin, ShoppingCart, Ticket, LifeBuoy, LogOut, UserCircle2,
  ChevronRight, Loader2, Inbox, Download, ArrowUpRight,
  LayoutDashboard,
  Menu, ShieldCheck, Save, Trash2, ChevronDown, ArrowLeft, Home, Plus, Pencil, Combine, Globe,
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import logo from "@/assets/digiformation-logo-official.png";
import UserDrawer from "@/components/UserDrawer";
import { downloadInvoicePdf } from "@/lib/invoice";

type SectionId =
  | "overview" | "company" | "addresses" | "orders" | "myClients" | "invoices" | "wallet" | "documents"
  | "editAccount" | "newServices" | "tickets" | "openTicket";

const menu: { id: SectionId; label: string; icon: import("lucide-react").LucideIcon }[] = [
  { id: "overview", label: "Dashboard", icon: LayoutDashboard },
  { id: "company", label: "My Company", icon: Building2 },
  { id: "addresses", label: "Address Subscription", icon: MapPin },
  { id: "orders", label: "My Orders", icon: ShoppingBag },
  { id: "myClients", label: "My Clients (B2B)", icon: UserCircle2 },
  { id: "invoices", label: "My Invoices", icon: FileText },
  { id: "wallet", label: "My Wallet", icon: Wallet },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "editAccount", label: "Edit Account", icon: UserCog },
  { id: "newServices", label: "Order New Services", icon: ShoppingCart },
  { id: "tickets", label: "My Tickets", icon: Ticket },
  { id: "openTicket", label: "Open a Ticket", icon: LifeBuoy },
];

interface Profile {
  full_name: string | null;
  email: string | null;
  phone: string | null;
  company_name: string | null;
  avatar_initials: string | null;
}

interface CompanyDetails {
  id: string;
  company_name: string | null;
  company_number: string | null;
  director_name: string | null;
  company_address: string | null;
  registered_address: string | null;
  correspondence_address: string | null;
  address_expire: string | null;
  confirmation_due: string | null;
  accounts_filing_due: string | null;
  auth_code: string | null;
  utr_number: string | null;
  activation_code: string | null;
  incorporation_date: string | null;
  sic_code: string | null;
  address_start: string | null;
  companies_house_personal_code: string | null;
}

const services = [
  { name: "Registered Office Address", price: "£40/yr", desc: "Use our address for your company (1 year contract)", icon: MapPin, link: "/uk-services/registered-office-address" },
  { name: "UK Company Formation", price: "From £130", desc: "Form a new UK Ltd company — pick a package", icon: Building2, link: "/uk-services/uk-ltd-formation" },
  { name: "Business Service Address", price: "£60/yr", desc: "Use for company registration & marketing", icon: MapPin, link: "/uk-services/registered-office-address" },
  { name: "Director Service Address", price: "£20/yr", desc: "Address for 1 Director (1 year contract)", icon: UserCog, link: "/uk-services/registered-office-address#director-service" },
  { name: "Confirmation Statement", price: "£80", desc: "Annual confirmation filing with Companies House", icon: FileText, link: "/uk-compliance/confirmation-statement" },
  { name: "Annual Accounts Filing", price: "From £100", desc: "Annual accounts submission to HMRC", icon: FileText, link: "/uk-compliance/annual-accounts-filing" },
  { name: "Company Name Change", price: "£30", desc: "Change your registered company name", icon: Building2, link: "/uk-compliance/company-name-change" },
  { name: "Company Address Change", price: "£10", desc: "Update your registered office address", icon: MapPin, link: "/uk-compliance/company-address-change" },
  { name: "EIN Number (US)", price: "$30", desc: "EIN registration with IRS for your US LLC", icon: FileText, link: "/usa-services/ein-number" },
];

// Compact "Order New Services" shortcuts shown on the dashboard overview.
// Keep this list short (5–6 items) — it's a quick launcher, not the full
// catalogue. Each entry links straight to the public service page where the
// client can see packages and start the checkout flow.
const QUICK_ORDER_SERVICES: { name: string; blurb: string; link: string; icon: import("lucide-react").LucideIcon }[] = [
  { name: "Companies House ID Verification", blurb: "Verify your identity for Companies House", icon: ShieldCheck, link: "/uk-services/ltd-id-verification" },
  { name: "UK Limited Company Registration", blurb: "Form a new UK Ltd company — pick a package", icon: Building2, link: "/uk-services/uk-ltd-formation" },
  { name: "Registered Office Address", blurb: "Use our London address for your company", icon: MapPin, link: "/uk-services/registered-office-address" },
  { name: "USA LLC Registration", blurb: "Start a US LLC — choose your state", icon: Globe, link: "/usa-services/us-llc-formation" },
  { name: "Confirmation Statement Filing", blurb: "Annual confirmation statement to Companies House", icon: FileText, link: "/uk-compliance/confirmation-statement" },
];


const StatusBadge = ({ status }: { status: string }) => {
  const variant =
    status === "ACTIVE" || status === "Active" || status === "Completed"
      ? "default"
      : status === "Pending" || status === "Open"
      ? "secondary"
      : "outline";
  return <Badge variant={variant}>{status}</Badge>;
};

const EmptyState = ({ icon: Icon, title, description, action }: { icon: import("lucide-react").LucideIcon; title: string; description: string; action?: React.ReactNode }) => (
  <div className="glass rounded-2xl p-10 text-center">
    <div className="inline-flex w-14 h-14 items-center justify-center rounded-full bg-primary/10 mb-3">
      <Icon className="w-7 h-7 opacity-70" />
    </div>
    <h3 className="text-lg font-semibold mb-1">{title}</h3>
    <p className="text-sm opacity-70 max-w-md mx-auto">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [companies, setCompanies] = useState<CompanyDetails[]>([]);
  const [orders, setOrders] = useState<ClientOrder[]>([]);
  const [subscriptions, setSubscriptions] = useState<ClientSubscription[]>([]);
  const [walletRows, setWalletRows] = useState<ClientWalletTransaction[]>([]);
  const [tickets, setTickets] = useState<ClientTicket[]>([]);
  const [managedClients, setManagedClients] = useState<ManagedClientRow[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  const [active, setActive] = useState<SectionId>("overview");
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  // When the portal owner clicks "Open client" on a B2B row in My Orders,
  // we jump straight into that client's workspace inside My Clients.
  const [focusedClientEmail, setFocusedClientEmail] = useState<string | null>(null);
  const openManagedClient = (email: string) => {
    setFocusedClientEmail(email);
    setActive("myClients");
  };

  // Sync active section from ?section= query param (used by the global UserDrawer for deep linking).
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const s = params.get("section") as SectionId | null;
    if (s && menu.some(m => m.id === s)) setActive(s);
  }, [location.search]);

  useSeo({
    title: "Client Dashboard | Digiformation Ltd",
    description: "Manage your Digiformation orders, services, documents, and billing in one place.",
    noindex: true,
  });

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        navigate("/reset-password", { replace: true });
        return;
      }
      if (event === "SIGNED_OUT") {
        // No auth wall on the dashboard: stay on the page as a guest.
        setUser(null);
        setLoading(false);
        return;
      }
      if (event === "INITIAL_SESSION" || event === "SIGNED_IN") {
        if (!session) {
          recoverSession().then(({ session: recovered }) => {
            if (recovered) setUser(recovered.user);
            else setLoading(false);
          });
          return;
        }
        const uEmail = session.user.email?.toLowerCase();
        if (uEmail === "info@digiformation.co.uk" || uEmail === "info@digiformation.uk") {
          navigate("/admin", { replace: true });
          return;
        }
        setUser((prev) => (prev?.id === session.user.id ? prev : session.user));
      }
    });

    return () => {
      sub.subscription.unsubscribe();
    };
  }, [navigate]);


  const reloadManagedClients = async () => {
    if (!user) return;
    const { data } = await supabase.from("managed_clients").select("*").eq("portal_owner_user_id", user.id).order("created_at", { ascending: false });
    setManagedClients(data || []);
  };
  const reloadOrders = async () => {
    if (!user) return;
    const { data } = await supabase.from("client_orders").select("*")
      .or(`user_id.eq.${user.id},placed_by_user_id.eq.${user.id}`)
      .order("order_date", { ascending: false });
    if (data) setOrders(data);
  };

  useEffect(() => {

    if (!user) return;
    let cancelled = false;
    (async () => {
      const emailLower = (user.email || "").toLowerCase();
      const [
        { data: prof },
        { data: comps },
        { data: role },
        { data: orderRows },
        { data: guestOrderRows },
        { data: subRows },
        { data: walletData },
        { data: ticketRows },
        { data: invRowsOwn },
        { data: invRowsOrphan },
        { data: managedRows },
      ] = await Promise.all([
        supabase.from("profiles").select("full_name,email,phone,company_name,avatar_initials").eq("user_id", user.id).maybeSingle(),
        supabase.from("client_company_details").select("*").eq("user_id", user.id).order("created_at", { ascending: true }),
        supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle(),
        // All orders directly linked to this account OR placed by this
        // account on behalf of a B2B/managed end-client. `placed_by_user_id`
        // is set by `generate-invoice` for every order submitted while the
        // portal owner is authenticated, regardless of the customer email.
        supabase.from("client_orders").select("*")
          .or(`user_id.eq.${user.id},placed_by_user_id.eq.${user.id}`)
          .order("order_date", { ascending: false }),
        // Legacy orphan-recovery: guest orders that predate portal-owner
        // tracking and happen to carry this account's own email.
        supabase.from("client_orders").select("*").is("user_id", null).is("placed_by_user_id", null).ilike("customer_email", emailLower).order("order_date", { ascending: false }),
        supabase.from("client_subscriptions").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("client_wallet_transactions").select("*").eq("user_id", user.id).order("txn_date", { ascending: false }),
        supabase.from("client_tickets").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("invoices").select("id,order_id,invoice_number,pdf_url,total_gbp,status")
          .or(`user_id.eq.${user.id},placed_by_user_id.eq.${user.id}`),
        supabase.from("invoices").select("id,order_id,invoice_number,pdf_url,total_gbp,status").is("user_id", null).is("placed_by_user_id", null).ilike("bill_to_email", emailLower),
        supabase.from("managed_clients").select("*").eq("portal_owner_user_id", user.id).order("created_at", { ascending: false }),
      ]);

      if (cancelled) return;
      // De-dupe & merge orders (owned + email-matched orphans) so repeat
      // purchases of the same service ALL appear as separate rows.
      const seen = new Set<string>();
      const combinedOrders: ClientOrder[] = [];
      for (const row of [...(orderRows || []), ...(guestOrderRows || [])]) {
        if (row?.id && !seen.has(row.id)) {
          seen.add(row.id);
          combinedOrders.push(row);
        }
      }
      combinedOrders.sort((a, b) => new Date(b.order_date || b.created_at).getTime() - new Date(a.order_date || a.created_at).getTime());

      // Attach invoice metadata (invoice number + PDF storage path) to each
      // order so the client can download deliverables from the modal.
      const invMap = new Map<string, Pick<ClientInvoice, "id" | "order_id" | "invoice_number" | "pdf_url" | "total_gbp" | "status">>();
      for (const inv of [...(invRowsOwn || []), ...(invRowsOrphan || [])]) {
        if (inv?.order_id) invMap.set(inv.order_id, inv);
      }
      for (const o of combinedOrders) {
        const inv = invMap.get(o.id);
        if (inv) {
          o.__invoice_number = inv.invoice_number;
          o.__invoice_pdf = inv.pdf_url;
          o.__invoice_status = inv.status;
        }
      }

      setProfile(prof as Profile);
      setCompanies((comps as CompanyDetails[]) || []);
      setOrders(combinedOrders);
      setSubscriptions(subRows || []);
      setWalletRows(walletData || []);
      setTickets(ticketRows || []);
      setManagedClients(managedRows || []);

      const uEmail = user.email?.toLowerCase();
      setIsAdmin(uEmail === "info@digiformation.co.uk" || uEmail === "info@digiformation.uk" || !!role);
      setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [user]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate("/", { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background grid place-items-center">
        <Loader2 className="w-8 h-8 animate-spin opacity-60" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background grid place-items-center px-6">
        <div className="max-w-md w-full text-center rounded-2xl border border-border/40 bg-card/40 backdrop-blur p-8">
          <h1 className="text-2xl font-semibold mb-2">Client Dashboard</h1>
          <p className="text-sm opacity-70 mb-6">
            You're browsing as a guest. Orders, invoices and documents are tied to an account,
            so sign in to see your own data.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="hero" className="rounded-full" onClick={() => navigate("/auth")}>
              Sign in
            </Button>
            <Button variant="outline" className="rounded-full" onClick={() => navigate("/")}>
              Back to site
            </Button>
          </div>
        </div>
      </div>
    );
  }


  const initials = profile?.avatar_initials || (profile?.full_name?.slice(0, 2) || user.email?.slice(0, 2) || "U").toUpperCase();
  const displayName = profile?.full_name?.trim() || user.email?.split("@")[0] || "Client";
  const walletBalance = walletRows.reduce((sum, row) => sum + (row.txn_type === "Debit" ? -Number(row.amount_gbp || 0) : Number(row.amount_gbp || 0)), 0);
  const formatGBP = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n || 0);

  // Split orders into portal-owner's own direct orders vs B2B orders placed
  // for end customers. B2B = customer_email differs from the owner's email.
  const ownerEmailLc = (user.email || "").toLowerCase().trim();
  const isB2BRow = (o: ClientOrder) => {
    const ce = (o.customer_email || "").toLowerCase().trim();
    return !!ce && !!ownerEmailLc && ce !== ownerEmailLc;
  };
  const directOrders = orders.filter((o) => !isB2BRow(o));
  const b2bOrders = orders.filter(isB2BRow);


  return (
    <div className="min-h-screen bg-gradient-hero grid-pattern">
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="p-0 w-[280px] sm:w-[320px] bg-sidebar border-r border-border/40 flex flex-col">
          <div className="p-5 border-b border-border/40">
            <Link to="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
              <img src={logo} alt="Digiformation Ltd logo — UK LTD & US LLC formation for non-residents worldwide" className="h-20 sm:h-24 w-auto object-contain" />
              <div className="leading-tight">
                <div className="text-sm font-semibold">Client Portal</div>
              </div>
            </Link>
          </div>

          <div className="p-5 border-b border-border/40">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-brand grid place-items-center font-semibold text-sm shadow-glow shrink-0">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold truncate">{displayName}</div>
                <div className="text-xs opacity-70 truncate">{user.email}</div>
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-3">
            {isAdmin && (
              <Button asChild variant="hero" className="w-full mb-3 rounded-full justify-start">
                <Link to="/admin" onClick={() => setMenuOpen(false)}>
                  <ShieldCheck className="w-4 h-4" />
                  Admin Panel
                </Link>
              </Button>
            )}
            {menu.map((m) => {
              const Icon = m.icon;
              const isActive = active === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => { setActive(m.id); setMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${
                    isActive ? "bg-primary/15 text-foreground" : "hover:bg-primary/10 opacity-80"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="flex-1 text-left">{m.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </nav>

          <div className="p-3 border-t border-border/40">
            <Button onClick={handleSignOut} variant="outline" className="w-full rounded-full">
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Main */}
      <main className="min-w-0">
        {/* Portal context bar — clearly separates portal from public website */}
        <div className="sticky top-0 z-30 bg-primary/15 border-b border-border/40 backdrop-blur-md px-4 sm:px-6 py-2 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
            <span className="font-semibold tracking-wide uppercase truncate">Client Portal</span>
            <span className="hidden sm:inline opacity-60">— Secure area</span>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 hover:bg-primary/10 transition shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <Home className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Back to Website</span>
            <span className="xs:hidden">Home</span>
          </Link>
        </div>

        {/* Top bar */}
        <header className="sticky top-[36px] sm:top-[40px] z-20 glass border-b border-border/40 px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full w-12 h-12 sm:w-14 sm:h-14"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="!w-7 !h-7 sm:!w-8 sm:!h-8" />
            </Button>
            {active !== "overview" && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActive("overview")}
                className="rounded-full hidden sm:inline-flex"
              >
                <ArrowLeft className="w-4 h-4" />
                Dashboard
              </Button>
            )}
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-brand grid place-items-center font-semibold text-sm shadow-glow"
              title={displayName}
            >
              {initials}
            </div>
            <Button onClick={handleSignOut} variant="hero" size="sm" className="rounded-full h-12 sm:h-14 px-4">
              <LogOut className="w-5 h-5" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </header>

        <div className="p-4 sm:p-8 max-w-6xl mx-auto">
          {active === "overview" && (
            <div className="space-y-6">
              <div className="glass rounded-2xl p-6 sm:p-8">
                <div className="text-xs opacity-70">Welcome back</div>
                <h2 className="text-2xl sm:text-3xl font-semibold mt-1">{displayName}</h2>
                <p className="text-sm opacity-75 mt-2 max-w-xl">
                  This is your client dashboard. Manage your company, track orders, raise tickets and order new services from one place.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Address", value: String(subscriptions.length || 0), icon: CalendarDays, id: "addresses" as SectionId },
                  { label: "My orders", value: String(directOrders.length), icon: ShoppingBag, id: "orders" as SectionId },
                  { label: "Wallet", value: formatGBP(walletBalance), icon: Wallet, id: "wallet" as SectionId },
                  { label: "Tickets", value: String(tickets.length), icon: Ticket, id: "tickets" as SectionId },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.label}
                      onClick={() => setActive(s.id)}
                      className="glass rounded-2xl p-5 text-left hover:shadow-glow transition"
                    >
                      <Icon className="w-5 h-5 opacity-70 mb-2" />
                      <div className="text-[11px] uppercase tracking-widest opacity-70">{s.label}</div>
                      <div className="text-xl font-semibold mt-1">{s.value}</div>
                    </button>
                  );
                })}
              </div>

              {b2bOrders.length > 0 && (
                <button
                  onClick={() => setActive("myClients")}
                  className="w-full glass rounded-2xl p-5 text-left hover:shadow-glow transition flex items-center justify-between gap-3 ring-1 ring-primary/25"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <UserCircle2 className="w-6 h-6 opacity-80 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-[11px] uppercase tracking-widest opacity-70">B2B / My clients</div>
                      <div className="text-sm mt-0.5 truncate">
                        {b2bOrders.length} order{b2bOrders.length === 1 ? "" : "s"} placed for your clients — tracked separately from your own orders.
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 opacity-70 shrink-0" />
                </button>
              )}

              {directOrders.length > 0 && (
                <div className="glass rounded-2xl p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="font-semibold">Recent orders <span className="text-xs font-normal opacity-60">(your own)</span></h3>
                      <p className="text-xs opacity-60 mt-0.5">Your latest {Math.min(directOrders.length, 5)} of {directOrders.length} direct order{directOrders.length === 1 ? "" : "s"}.</p>
                    </div>
                    <button onClick={() => setActive("orders")} className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1">
                      View all <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {directOrders.slice(0, 5).map((o) => (
                      <button
                        key={o.id}
                        onClick={() => setActive("orders")}
                        className="w-full flex items-center justify-between gap-3 rounded-xl bg-muted/20 hover:bg-muted/30 transition px-3 py-2.5 text-left"
                      >
                        <div className="min-w-0">
                          <div className="font-mono text-xs text-primary">{o.order_ref || "—"}</div>
                          <div className="text-sm truncate">{o.service}</div>
                          <div className="text-[11px] opacity-60">{o.order_date || (o.created_at ? new Date(o.created_at).toLocaleDateString() : "")} • {formatGBP(Number(o.amount_gbp || 0))}</div>
                        </div>
                        <StatusBadge status={o.status} />
                      </button>
                    ))}
                  </div>
                </div>
              )}


              {/* Order New Services — compact shortcut launcher */}
              <div className="glass rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4 gap-3">
                  <div className="min-w-0">
                    <h3 className="font-semibold flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4 opacity-80" />
                      Order New Services
                    </h3>
                    <p className="text-xs opacity-60 mt-0.5">Jump straight to a service page to view packages and place an order.</p>
                  </div>
                  <button
                    onClick={() => setActive("newServices")}
                    className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    All services <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {QUICK_ORDER_SERVICES.map((s) => {
                    const Icon = s.icon;
                    return (
                      <Link
                        key={s.name}
                        to={s.link}
                        className="group rounded-xl bg-muted/20 hover:bg-muted/40 transition p-4 flex items-start gap-3 text-left"
                      >
                        <div className="rounded-lg bg-primary/10 text-primary p-2 shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-sm truncate">{s.name}</div>
                          <div className="text-[11px] opacity-70 mt-0.5 line-clamp-2">{s.blurb}</div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 opacity-40 group-hover:opacity-100 transition shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">

                <button onClick={() => setActive("newServices")} className="glass rounded-2xl p-6 text-left hover:shadow-glow transition">
                  <ShoppingCart className="w-6 h-6 opacity-80 mb-2" />
                  <div className="font-semibold">Order New Services</div>
                  <p className="text-xs opacity-70 mt-1">Browse formations, addresses, compliance and more.</p>
                </button>
                <button onClick={() => setActive("openTicket")} className="glass rounded-2xl p-6 text-left hover:shadow-glow transition">
                  <LifeBuoy className="w-6 h-6 opacity-80 mb-2" />
                  <div className="font-semibold">Need help?</div>
                  <p className="text-xs opacity-70 mt-1">Open a support ticket — we usually reply within 24h.</p>
                </button>
              </div>
            </div>
          )}


          {active === "company" && (
            <MyCompaniesSection userId={user.id} companies={companies} onChange={setCompanies} editable={false} />
          )}

          {active === "addresses" && (
            <MyAddressesSection userId={user.id} editable={false} />
          )}

          {active === "orders" && (
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h2 className="text-lg font-semibold">My orders</h2>
                  <p className="text-xs opacity-60 mt-0.5">
                    Orders you placed for yourself / your own business.
                    {b2bOrders.length > 0 && (
                      <> Orders you placed for your customers live in{" "}
                        <button onClick={() => setActive("myClients")} className="text-primary hover:underline">B2B / My clients</button>.
                      </>
                    )}
                  </p>
                </div>
                {b2bOrders.length > 0 && (
                  <button
                    onClick={() => setActive("myClients")}
                    className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                  >
                    View B2B orders ({b2bOrders.length}) <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <ClientOrdersSection
                rows={directOrders}
                ownerEmail={ownerEmailLc}
                onBrowse={() => setActive("newServices")}
              />
            </div>
          )}

          {active === "myClients" && (
            <div className="space-y-3">
              <div>
                <h2 className="text-lg font-semibold">B2B / My clients</h2>
                <p className="text-xs opacity-60 mt-0.5">
                  Orders you placed for your own customers — grouped per client, tracked separately from{" "}
                  <button onClick={() => setActive("orders")} className="text-primary hover:underline">your own orders</button>.
                </p>
              </div>
              <MyClientsSection
                rows={b2bOrders}
                ownerEmail={ownerEmailLc}
                ownerUserId={user.id}
                managedClients={managedClients}
                focusedEmail={focusedClientEmail}
                onFocusHandled={() => setFocusedClientEmail(null)}
                onReload={async () => { await reloadManagedClients(); await reloadOrders(); }}
              />

            </div>
          )}


          {active === "invoices" && (
            <ClientInvoicesSection userId={user.id} />
          )}

          {active === "wallet" && (
            <ClientWalletSection rows={walletRows} balance={walletBalance} />
          )}

          {active === "documents" && (
            <ClientDocumentsSection userId={user.id} />
          )}

          {active === "editAccount" && (
            <EditAccountForm profile={profile} email={user.email || ""} onSaved={(p) => setProfile(p)} />
          )}

          {active === "newServices" && (
            <div>
              <p className="text-sm opacity-70 mb-5">Browse and order any additional service for your company.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.name} className="glass rounded-xl p-5 hover:shadow-glow transition">
                      <Icon className="w-7 h-7 mb-3 opacity-80" />
                      <div className="font-semibold">{s.name}</div>
                      <div className="text-xs opacity-70 mt-1">{s.desc}</div>
                      <div className="flex items-center justify-between mt-4">
                        <span className="font-semibold text-sm">{s.price}</span>
                        <Button asChild size="sm" variant="hero" className="rounded-full">
                          <Link to={s.link || "/packages"}>Order <ArrowUpRight className="w-3.5 h-3.5" /></Link>
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}



          {active === "tickets" && (
            <ClientTicketsSection rows={tickets} onOpen={() => setActive("openTicket")} />
          )}

          {active === "openTicket" && <OpenTicketForm userId={user.id} onSubmitted={() => setActive("tickets")} />}
        </div>
      </main>
      <UserDrawer />
    </div>
  );
};

/* ---- forms ---- */

const EditAccountForm = ({ profile, email, onSaved }: { profile: Profile | null; email: string; onSaved: (p: Profile) => void }) => {
  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [companyName, setCompanyName] = useState(profile?.company_name || "");
  const [saving, setSaving] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const update = {
      full_name: fullName.trim().slice(0, 100),
      phone: phone.trim().slice(0, 30),
      company_name: companyName.trim().slice(0, 150),
      avatar_initials: (fullName.trim() || email).slice(0, 2).toUpperCase(),
    };
    const { error } = await supabase.from("profiles").update(update).eq("user_id", user.id);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success("Account updated");
    onSaved({ ...(profile || {} as Profile), ...update, email });
  };

  return (
    <form onSubmit={save} className="glass rounded-2xl p-6 sm:p-8 space-y-5 max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="fn">Full Name</Label>
          <Input id="fn" value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="em">Email</Label>
          <Input id="em" value={email} disabled className="mt-1.5 opacity-70" />
        </div>
        <div>
          <Label htmlFor="ph">Phone</Label>
          <Input id="ph" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+44 7700 000000" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="co">Company Name</Label>
          <Input id="co" value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="mt-1.5" />
        </div>
      </div>
      <Button type="submit" variant="hero" className="rounded-full" disabled={saving}>
        {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save Changes
      </Button>
    </form>
  );
};

interface AddressRow {
  id: string;
  label: string;
  service_type: string;
  address_line1: string | null;
  address_line2: string | null;
  city: string | null;
  county: string | null;
  postcode: string | null;
  country: string | null;
  start_date: string | null;
  expire_date: string | null;
  status: string;
  notes: string | null;
  utr_number: string | null;
  auth_code: string | null;
  activation_code: string | null;
}

const MyCompaniesSection = ({ userId, companies, onChange, editable = false }: { userId: string; companies: CompanyDetails[]; onChange: (c: CompanyDetails[]) => void; editable?: boolean }) => {
  const [savingId, setSavingId] = useState<string | null>(null);

  const updateField = (id: string, patch: Partial<CompanyDetails>) => {
    onChange(companies.map(c => c.id === id ? { ...c, ...patch } : c));
  };

  const saveCompany = async (c: CompanyDetails) => {
    setSavingId(c.id);
    const { id, ...rest } = c;
    const cleaned: Partial<CompanyDetails> = { ...rest };
    ["incorporation_date", "address_expire", "address_start", "confirmation_due", "accounts_filing_due"].forEach(k => {
      if (cleaned[k] === "") cleaned[k] = null;
    });
    const { error } = await supabase.from("client_company_details").update(cleaned).eq("id", id);
    setSavingId(null);
    if (error) toast.error(error.message); else toast.success("Company saved");
  };

  const deleteCompany = async (id: string) => {
    if (!confirm("Delete this company?")) return;
    const { error } = await supabase.from("client_company_details").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    onChange(companies.filter(c => c.id !== id));
    toast.success("Company removed");
  };

  // Top section (company info) — order matches admin panel
  const topFields: { key: keyof CompanyDetails; label: string; type?: string }[] = [
    { key: "company_name", label: "Company Name" },
    { key: "company_number", label: "Company Number" },
    { key: "incorporation_date", label: "Incorporation Date", type: "date" },
    { key: "confirmation_due", label: "Confirmation Statement Due", type: "date" },
    { key: "accounts_filing_due", label: "Annual Filing Due", type: "date" },
    { key: "auth_code", label: "Authentication Code" },
    { key: "activation_code", label: "Activation Code" },
    { key: "utr_number", label: "UTR Number" },
    { key: "director_name", label: "Director Name" },
    { key: "sic_code", label: "SIC Code" },
  ];
  // Address section — order matches admin panel
  const addressTextFields: { key: keyof CompanyDetails; label: string }[] = [
    { key: "registered_address", label: "Registered Office Address" },
    { key: "correspondence_address", label: "Correspondence Address" },
  ];
  const addressDateFields: { key: keyof CompanyDetails; label: string }[] = [
    { key: "address_start", label: "Address Start Date" },
    { key: "address_expire", label: "Address Expiry Date" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-sm opacity-70">Your registered company details. Contact our team if anything needs updating.</p>
      </div>

      {companies.length === 0 && (
        <EmptyState
          icon={Building2}
          title="No company details on file"
          description="Your company details will appear here once added by our team."
        />
      )}

      <div className="grid sm:grid-cols-2 gap-5">
        {companies.map((c, idx) => (
          <CompanyCard
            key={c.id}
            company={c}
            index={idx}
            topFields={topFields}
            addressTextFields={addressTextFields}
            addressDateFields={addressDateFields}
            editable={editable}
            saving={savingId === c.id}
            onChange={(patch) => updateField(c.id, patch)}
            onSave={() => saveCompany(c)}
            onDelete={() => deleteCompany(c.id)}
          />
        ))}
      </div>
    </div>
  );
};

const CompanyCard = ({
  company: c, index: idx, topFields, addressTextFields, addressDateFields, saving, editable = true, onChange, onSave, onDelete,
}: {
  company: CompanyDetails; index: number;
  topFields: { key: keyof CompanyDetails; label: string; type?: string }[];
  addressTextFields: { key: keyof CompanyDetails; label: string }[];
  addressDateFields: { key: keyof CompanyDetails; label: string }[];
  saving: boolean;
  editable?: boolean;
  onChange: (patch: Partial<CompanyDetails>) => void;
  onSave: () => void; onDelete: () => void;
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="px-6 pt-5 pb-3 border-b border-border/40">
        <h3 className="font-bold text-lg uppercase tracking-wide">{c.company_name?.trim() || `Company #${idx + 1}`}</h3>
      </div>
      <div className="p-6 space-y-3 text-sm">
        <Row label="Company No:" value={c.company_number} />
        <Row label="Director's Name:" value={c.director_name} />
        <Row label="Registered Office Address" value={c.registered_address} multiline />
        <Row label="Correspondence Address" value={c.correspondence_address} multiline />
        <button
          type="button"
          onClick={() => setOpen(o => !o)}
          className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 underline hover:opacity-80 mt-2"
        >
          {open ? "Hide Info" : "View More Info"}
          <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <div className="pt-4 mt-2 border-t border-border/40 space-y-5">
            {(() => {
              const nameField = topFields.find(f => f.key === "company_name");
              const restFields = topFields.filter(f => f.key !== "company_name");
              const renderField = (f: { key: keyof CompanyDetails; label: string; type?: string }) => (
                <div key={f.key as string}>
                  <Label className="text-[11px] uppercase tracking-wider text-white/60">{f.label}</Label>
                  <Input
                    type={f.type || "text"}
                    value={(c[f.key] as string) || ""}
                    onChange={(e) => onChange({ [f.key]: e.target.value })}
                    className="mt-1.5 text-white"
                    readOnly={!editable}
                    disabled={!editable}
                  />
                </div>
              );
              return (
                <>
                  {nameField && (
                    <div className="grid sm:grid-cols-2 gap-3">{renderField(nameField)}</div>
                  )}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Companies House Personal Code</h4>
                    <p className="text-[11px] text-white/60">11-character code per director. Add one per line for multiple directors.</p>
                    <Textarea
                      value={(c.companies_house_personal_code as string) || ""}
                      onChange={(e) => onChange({ companies_house_personal_code: e.target.value })}
                      className="mt-1.5 text-white"
                      rows={4}
                      placeholder={"Director 1: XXXXXXXXXXX\nDirector 2: XXXXXXXXXXX"}
                      readOnly={!editable}
                      disabled={!editable}
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">{restFields.map(renderField)}</div>
                </>
              );
            })()}

            <div className="pt-4 border-t border-border/40 space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/80">Address Details</h4>
              {addressTextFields.map(f => (
                <div key={f.key as string}>
                  <Label className="text-[11px] uppercase tracking-wider text-white/60">{f.label}</Label>
                  <Textarea
                    value={(c[f.key] as string) || ""}
                    onChange={(e) => onChange({ [f.key]: e.target.value })}
                    className="mt-1.5 text-white"
                    rows={2}
                    readOnly={!editable}
                    disabled={!editable}
                  />
                </div>
              ))}
              <div className="grid sm:grid-cols-2 gap-3">
                {addressDateFields.map(f => (
                  <div key={f.key as string}>
                    <Label className="text-[11px] uppercase tracking-wider text-white/60">{f.label}</Label>
                    <Input
                      type="date"
                      value={(c[f.key] as string) || ""}
                      onChange={(e) => onChange({ [f.key]: e.target.value })}
                      className="mt-1.5 text-white"
                      readOnly={!editable}
                      disabled={!editable}
                    />
                  </div>
                ))}
              </div>
            </div>

            {editable && (
              <div className="flex justify-between items-center">
                <Button variant="ghost" size="sm" onClick={onDelete} className="text-destructive">
                  <Trash2 className="w-4 h-4 mr-1" /> Delete
                </Button>
                <Button variant="hero" size="sm" className="rounded-full" onClick={onSave} disabled={saving}>
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save</>}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const Row = ({ label, value, multiline = false }: { label: string; value?: string | null; multiline?: boolean }) => (
  <div className={multiline ? "grid grid-cols-[140px_1fr] gap-3 items-start" : "grid grid-cols-[140px_1fr] gap-3 items-center"}>
    <span className="font-semibold text-white">{label}</span>
    <span className={multiline ? "text-white whitespace-pre-line" : "text-white"}>{value?.trim() || "—"}</span>
  </div>
);


const MyAddressesSection = ({ userId, editable = false }: { userId: string; editable?: boolean }) => {
  const [rows, setRows] = useState<AddressRow[] | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data } = await supabase
      .from("client_addresses")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    setRows((data as AddressRow[]) || []);
  }, [userId]);

  useEffect(() => {
    load();
  }, [load]);

  const updateField = (id: string, patch: Partial<AddressRow>) => {
    setRows(prev => (prev || []).map(a => a.id === id ? { ...a, ...patch } : a));
  };

  const saveAddress = async (a: AddressRow) => {
    setSavingId(a.id);
    const { id, ...rest } = a;
    const cleaned = { ...rest };
    ["start_date", "expire_date"].forEach(k => { if (cleaned[k] === "") cleaned[k] = null; });
    const { error } = await supabase.from("client_addresses").update(cleaned).eq("id", id);
    setSavingId(null);
    if (error) toast.error(error.message); else toast.success("Address saved");
  };

  const deleteAddress = async (id: string) => {
    if (!confirm("Delete this address?")) return;
    const { error } = await supabase.from("client_addresses").delete().eq("id", id);
    if (error) return toast.error(error.message);
    setRows(prev => (prev || []).filter(a => a.id !== id));
    toast.success("Address removed");
  };

  if (rows === null) {
    return <div className="glass rounded-2xl p-10 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto opacity-60" /></div>;
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <p className="text-sm opacity-70">{editable ? "Manage registered office, business service, and director address records." : "Standalone address services you have purchased from DigiFormation Ltd."}</p>
      </div>
      {rows.length === 0 && <EmptyState icon={MapPin} title="No address on file" description="Address details will appear here once added by our team." />}
      <div className="grid sm:grid-cols-2 gap-5">
        {rows.map((a) => (
          <AddressCard
            key={a.id}
            address={a}
            editable={editable}
            saving={savingId === a.id}
            onChange={(patch) => updateField(a.id, patch)}
            onSave={() => saveAddress(a)}
            onDelete={() => deleteAddress(a.id)}
          />
        ))}
      </div>
    </div>
  );
};

const AddressCard = ({
  address: a, editable, saving, onChange, onSave, onDelete,
}: {
  address: AddressRow; editable: boolean; saving: boolean;
  onChange: (patch: Partial<AddressRow>) => void;
  onSave: () => void; onDelete: () => void;
}) => {
  const [open, setOpen] = useState(false);
  const fullAddress = [a.address_line1, a.address_line2, a.city, a.county, a.postcode, a.country].filter(Boolean).join(", ");
  const isExpired = (() => {
    if (a.expire_date) {
      const exp = new Date(a.expire_date);
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (!isNaN(exp.getTime()) && exp < today) return true;
    }
    return a.status !== "active";
  })();

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="px-6 pt-5 pb-3 border-b border-border/40 flex items-center justify-between gap-2">
        <h3 className="font-bold text-lg uppercase tracking-wide truncate">{a.label?.trim() || "Address"}</h3>
        <StatusBadge status={isExpired ? "Expired" : "Active"} />
      </div>
      <div className="p-6 space-y-3 text-sm">
        <Row label="Service Type:" value={(a.service_type || "").replace(/_/g, " ")} />
        <Row label="Postcode:" value={a.postcode} />
        <Row label="Address" value={fullAddress} multiline />
        {(editable || a.start_date || a.expire_date) && (
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 underline hover:opacity-80 mt-2"
          >
            {open ? "Hide Info" : "View More Info"}
            <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        )}
        {open && (
          <div className="pt-4 mt-2 border-t border-border/40 space-y-4">
            {editable ? (
              <>
                <div className="grid sm:grid-cols-2 gap-3">
                  <AddressField label="Label" value={a.label} onChange={(v) => onChange({ label: v })} />
                  <AddressField label="Service Type" value={a.service_type} onChange={(v) => onChange({ service_type: v })} />
                  <AddressField label="Address Line 1" value={a.address_line1} onChange={(v) => onChange({ address_line1: v })} />
                  <AddressField label="Address Line 2" value={a.address_line2} onChange={(v) => onChange({ address_line2: v })} />
                  <AddressField label="City" value={a.city} onChange={(v) => onChange({ city: v })} />
                  <AddressField label="County" value={a.county} onChange={(v) => onChange({ county: v })} />
                  <AddressField label="Postcode" value={a.postcode} onChange={(v) => onChange({ postcode: v })} />
                  <AddressField label="Country" value={a.country} onChange={(v) => onChange({ country: v })} />
                  <AddressField label="Start Date" type="date" value={a.start_date} onChange={(v) => onChange({ start_date: v })} />
                  <AddressField label="Expiry Date" type="date" value={a.expire_date} onChange={(v) => onChange({ expire_date: v })} />
                  <AddressField label="Status" value={a.status} onChange={(v) => onChange({ status: v })} />
                </div>
                <div>
                  <Label className="text-[11px] uppercase tracking-wider opacity-60">Notes</Label>
                  <Textarea value={a.notes || ""} onChange={(e) => onChange({ notes: e.target.value })} className="mt-1.5" rows={3} />
                </div>
                <div className="flex justify-between items-center">
                  <Button variant="ghost" size="sm" onClick={onDelete} className="text-destructive">
                    <Trash2 className="w-4 h-4 mr-1" /> Delete
                  </Button>
                  <Button variant="hero" size="sm" className="rounded-full" onClick={onSave} disabled={saving}>
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save</>}
                  </Button>
                </div>
              </>
            ) : (
              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div><Label className="text-[11px] uppercase tracking-wider opacity-60">Start Date</Label><div className="mt-1">{a.start_date || "—"}</div></div>
                  <div><Label className="text-[11px] uppercase tracking-wider opacity-60">Expiry Date</Label><div className="mt-1">{a.expire_date || "—"}</div></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div><Label className="text-[11px] uppercase tracking-wider opacity-60">Auth Code</Label><div className="mt-1 font-mono">{a.auth_code || "—"}</div></div>
                  <div><Label className="text-[11px] uppercase tracking-wider opacity-60">Activation Code</Label><div className="mt-1 font-mono">{a.activation_code || "—"}</div></div>
                  <div><Label className="text-[11px] uppercase tracking-wider opacity-60">UTR Number</Label><div className="mt-1 font-mono">{a.utr_number || "—"}</div></div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const AddressField = ({ label, value, onChange, type = "text" }: { label: string; value: string | number | null | undefined; onChange: (v: string) => void; type?: string }) => (
  <div>
    <Label className="text-[11px] uppercase tracking-wider opacity-60">{label}</Label>
    <Input type={type} value={value || ""} onChange={(e) => onChange(e.target.value)} className="mt-1.5" />
  </div>
);

const ORDER_STAGES = [
  { key: "confirmed", label: "Confirmed", match: ["new", "confirm", "received", "pending"] },
  { key: "processing", label: "In Progress", match: ["progress", "processing", "start"] },
  { key: "completed", label: "Completed", match: ["complete", "delivered", "done"] },
];
const stageIndex = (status: string) => {
  const s = (status || "").toLowerCase();
  if (s.includes("cancel")) return -1;
  if (ORDER_STAGES[2].match.some((m) => s.includes(m))) return 2;
  if (ORDER_STAGES[1].match.some((m) => s.includes(m))) return 1;
  return 0;
};

/* ---- B2B / My Clients ----
 * A portal owner (e.g. a reseller placing orders for their own customers)
 * sees every order they submitted grouped by the end-customer email. Clicking
 * a client card drills into a per-client order list with status tracking and
 * invoice download.
 */
interface ManagedClient {
  key: string;              // managed_client_id when available, else lower(email)
  id: string | null;        // managed_clients.id (null for orphan email-only groups)
  email: string | null;
  name: string | null;
  phone: string | null;
  company: string | null;
  notes: string | null;
  country: string | null;
  orders: ClientOrder[];
  totalGbp: number;
  lastDate: string;
  statuses: { pending: number; inProgress: number; completed: number };
}

const buildManagedClients = (
  rows: ClientOrder[],
  ownerEmail: string,
  managedClients: ManagedClientRow[] = [],
): ManagedClient[] => {
  const byId = new Map<string, ManagedClient>();
  const byEmail = new Map<string, ManagedClient>();
  const map = new Map<string, ManagedClient>();

  // Seed with persistent managed_clients so empty clients still appear
  for (const mc of managedClients) {
    const emailLc = (mc.email || "").toLowerCase().trim();
    const client: ManagedClient = {
      key: `mc:${mc.id}`,
      id: mc.id,
      email: mc.email || null,
      name: mc.name || null,
      phone: mc.phone || null,
      company: mc.company || null,
      notes: mc.notes || null,
      country: null,
      orders: [],
      totalGbp: 0,
      lastDate: mc.updated_at || mc.created_at || "",
      statuses: { pending: 0, inProgress: 0, completed: 0 },
    };
    map.set(client.key, client);
    byId.set(mc.id, client);
    if (emailLc) byEmail.set(emailLc, client);
  }

  for (const o of rows) {
    const email = (o.customer_email || "").toLowerCase().trim();
    if (!email || email === ownerEmail) continue; // skip self-orders
    let c: ManagedClient | undefined;
    if (o.managed_client_id && byId.has(o.managed_client_id)) {
      c = byId.get(o.managed_client_id);
    } else if (byEmail.has(email)) {
      c = byEmail.get(email);
    } else {
      // Orphan email group (no managed_clients row yet)
      const key = `em:${email}`;
      c = map.get(key);
      if (!c) {
        c = {
          key,
          id: null,
          email: o.customer_email || null,
          name: o.customer_name || null,
          phone: o.customer_whatsapp || o.customer_phone_e164 || null,
          company: null,
          notes: null,
          country: o.country_code || null,
          orders: [],
          totalGbp: 0,
          lastDate: o.order_date || o.created_at || "",
          statuses: { pending: 0, inProgress: 0, completed: 0 },
        };
        map.set(key, c);
        byEmail.set(email, c);
      }
    }
    if (!c) continue;
    c.orders.push(o);
    c.totalGbp += Number(o.amount_gbp || 0);
    const d = o.order_date || o.created_at || "";
    if (d > c.lastDate) c.lastDate = d;
    const s = (o.status || "").toLowerCase();
    if (s === "completed") c.statuses.completed++;
    else if (s === "in progress" || s === "in-progress") c.statuses.inProgress++;
    else c.statuses.pending++;
    if (!c.name && o.customer_name) c.name = o.customer_name;
    if (!c.phone && (o.customer_whatsapp || o.customer_phone_e164)) c.phone = o.customer_whatsapp || o.customer_phone_e164;
    if (!c.country && o.country_code) c.country = o.country_code;
  }
  return Array.from(map.values()).sort((a, b) => (b.lastDate || "").localeCompare(a.lastDate || ""));
};

type ClientSort = "recent" | "orders" | "spend" | "name";
type ClientStatusFilter = "all" | "pending" | "inProgress" | "completed";

interface MyClientsSectionProps {
  rows: ClientOrder[];
  ownerEmail: string;
  ownerUserId: string;
  managedClients: ManagedClientRow[];
  focusedEmail?: string | null;
  onFocusHandled?: () => void;
  onReload: () => Promise<void>;
}

const MyClientsSection = ({ rows, ownerEmail, ownerUserId, managedClients, focusedEmail, onFocusHandled, onReload }: MyClientsSectionProps) => {
  const clients = buildManagedClients(rows, ownerEmail, managedClients);

  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<ClientSort>("recent");
  const [statusFilter, setStatusFilter] = useState<ClientStatusFilter>("all");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorClient, setEditorClient] = useState<ManagedClient | null>(null); // null = create
  const [mergeOpen, setMergeOpen] = useState(false);
  const [mergeSourceId, setMergeSourceId] = useState<string | null>(null);
  const fmt = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n || 0);

  // Deep-link: match by email against any client (persistent or orphan).
  useEffect(() => {
    if (!focusedEmail) return;
    const email = focusedEmail.toLowerCase().trim();
    const match = clients.find((c) => (c.email || "").toLowerCase().trim() === email);
    if (match) {
      setSelectedKey(match.key);
      onFocusHandled?.();
    }
  }, [focusedEmail, clients, onFocusHandled]);

  const openCreate = () => { setEditorClient(null); setEditorOpen(true); };
  const openEdit = (c: ManagedClient) => { setEditorClient(c); setEditorOpen(true); };
  const openMerge = (c: ManagedClient) => { setMergeSourceId(c.id); setMergeOpen(true); };

  const doMerge = async (targetId: string) => {
    if (!mergeSourceId || !targetId || mergeSourceId === targetId) return;
    const { data, error } = await supabase.rpc("merge_managed_clients", { _target: targetId, _source: mergeSourceId });
    if (error) { toast.error(error.message || "Merge failed"); return; }
    toast.success(`Merged — ${(data && typeof data === "object" && !Array.isArray(data) && typeof data.moved_orders === "number" ? data.moved_orders : 0)} order(s) moved.`);
    setMergeOpen(false); setMergeSourceId(null); setSelectedKey(null);
    await onReload();
  };

  const dialogs = (
    <>
      <ManagedClientEditor
        open={editorOpen}
        onOpenChange={setEditorOpen}
        ownerUserId={ownerUserId}
        client={editorClient}
        onSaved={async () => { setEditorOpen(false); await onReload(); }}
      />
      <MergeClientDialog
        open={mergeOpen}
        onOpenChange={setMergeOpen}
        sourceId={mergeSourceId}
        candidates={clients.filter((c) => c.id && c.id !== mergeSourceId)}
        onMerge={doMerge}
      />
    </>
  );

  if (clients.length === 0) {
    return (
      <>
        <EmptyState
          icon={UserCircle2}
          title="No B2B clients yet"
          description="Add a client below, or place an order for someone else — they'll appear here with their own order history, invoices and status tracking."
          action={<Button variant="hero" className="rounded-full" onClick={openCreate}><Plus className="w-4 h-4" /> Add client</Button>}
        />
        {dialogs}
      </>
    );
  }

  const selected = selectedKey ? clients.find((c) => c.key === selectedKey) : null;


  // ---- Client detail workspace ----
  if (selected) {
    const sortedOrders = [...selected.orders].sort(
      (a, b) => new Date(b.order_date || b.created_at || 0).getTime() - new Date(a.order_date || a.created_at || 0).getTime(),
    );
    const activeCount = selected.statuses.pending + selected.statuses.inProgress;
    const invoicedOrders = sortedOrders.filter((o) => o.__invoice_pdf);
    const latest = sortedOrders[0];

    const openInvoice = async (path: string) => {
      const { data, error } = await supabase.storage.from("invoices").createSignedUrl(path, 60 * 60);
      if (error || !data?.signedUrl) return toast.error("Could not open invoice — please try again.");
      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    };

    return (
      <>
      <div className="space-y-5">
        <button onClick={() => setSelectedKey(null)} className="inline-flex items-center gap-1.5 text-sm opacity-80 hover:opacity-100">
          <ArrowLeft className="w-4 h-4" /> Back to My Clients
        </button>


        {/* Client summary */}
        <div className="glass rounded-2xl p-5 sm:p-6">
          <div className="flex items-start gap-4 flex-wrap">
            <div className="w-14 h-14 rounded-full bg-gradient-brand grid place-items-center font-semibold text-base shadow-glow shrink-0">
              {(selected.name || selected.email || "?").slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold truncate">{selected.name || selected.email}</h3>
              <div className="text-sm opacity-70 truncate">{selected.email}</div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs opacity-70">
                {selected.company && <span>🏢 {selected.company}</span>}
                {selected.phone && <span>📞 {selected.phone}</span>}
                {selected.country && <span>🌍 {selected.country}</span>}
                {latest && <span>Last order: {latest.order_date || (latest.created_at ? new Date(latest.created_at).toLocaleDateString() : "—")}</span>}
              </div>
              {selected.notes && <div className="mt-2 text-xs opacity-70 italic">"{selected.notes}"</div>}
            </div>
            <div className="flex gap-2 shrink-0">
              <Button size="sm" variant="outline" className="rounded-full" onClick={() => openEdit(selected)}>
                <Pencil className="w-3.5 h-3.5" /> Edit
              </Button>
              {selected.id && clients.filter((c) => c.id && c.id !== selected.id).length > 0 && (
                <Button size="sm" variant="ghost" className="rounded-full" onClick={() => openMerge(selected)}>
                  <Combine className="w-3.5 h-3.5" /> Merge
                </Button>
              )}
            </div>
          </div>


          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            <div className="rounded-xl bg-muted/20 p-3">
              <div className="text-[10px] uppercase tracking-widest opacity-60">Total orders</div>
              <div className="text-xl font-semibold mt-0.5">{selected.orders.length}</div>
            </div>
            <div className="rounded-xl bg-muted/20 p-3">
              <div className="text-[10px] uppercase tracking-widest opacity-60">Active</div>
              <div className="text-xl font-semibold mt-0.5">{activeCount}</div>
            </div>
            <div className="rounded-xl bg-muted/20 p-3">
              <div className="text-[10px] uppercase tracking-widest opacity-60">Completed</div>
              <div className="text-xl font-semibold mt-0.5">{selected.statuses.completed}</div>
            </div>
            <div className="rounded-xl bg-muted/20 p-3">
              <div className="text-[10px] uppercase tracking-widest opacity-60">Total billed</div>
              <div className="text-xl font-semibold mt-0.5">{fmt(selected.totalGbp)}</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {selected.statuses.pending > 0 && <Badge variant="secondary">Pending: {selected.statuses.pending}</Badge>}
            {selected.statuses.inProgress > 0 && <Badge variant="outline">In Progress: {selected.statuses.inProgress}</Badge>}
            {selected.statuses.completed > 0 && <Badge>Completed: {selected.statuses.completed}</Badge>}
          </div>
        </div>

        {/* Orders for this client */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-sm">Orders for this client</h4>
            <span className="text-xs opacity-60">{sortedOrders.length} total</span>
          </div>
          <ClientOrdersSection rows={sortedOrders} ownerEmail={ownerEmail} onBrowse={() => {}} />
        </div>

        {/* Deliverables / invoices */}
        <div className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-sm">Deliverables & invoices</h4>
            <span className="text-xs opacity-60">{invoicedOrders.length} file{invoicedOrders.length === 1 ? "" : "s"}</span>
          </div>
          {invoicedOrders.length === 0 ? (
            <p className="text-xs opacity-60">No invoices or client-facing documents attached yet.</p>
          ) : (
            <div className="space-y-2">
              {invoicedOrders.map((o) => (
                <div key={o.id} className="flex items-center justify-between gap-3 rounded-xl bg-muted/20 px-3 py-2.5">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{o.__invoice_number || o.order_ref}</div>
                    <div className="text-[11px] opacity-60 truncate">{o.service} • {fmt(Number(o.amount_gbp || 0))}</div>
                  </div>
                  <button onClick={() => openInvoice(o.__invoice_pdf)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline shrink-0">
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Activity */}
        <div className="glass rounded-2xl p-5">
          <h4 className="font-semibold text-sm mb-3">Recent activity</h4>
          <div className="space-y-2">
            {sortedOrders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <div className="font-mono text-xs text-primary truncate">{o.order_ref || "—"}</div>
                  <div className="text-xs opacity-70 truncate">{o.service}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] opacity-60">{o.order_date || (o.created_at ? new Date(o.created_at).toLocaleDateString() : "")}</span>
                  <StatusBadge status={o.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {dialogs}
      </>
    );

  }

  // ---- List view: search + sort + filter ----
  const q = search.toLowerCase().trim();
  const filtered = clients
    .filter((c) => {
      if (statusFilter === "pending" && c.statuses.pending === 0) return false;
      if (statusFilter === "inProgress" && c.statuses.inProgress === 0) return false;
      if (statusFilter === "completed" && c.statuses.completed === 0) return false;
      if (!q) return true;
      return (
        (c.name || "").toLowerCase().includes(q) ||
        (c.email || "").toLowerCase().includes(q) ||
        (c.phone || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "orders") return b.orders.length - a.orders.length;
      if (sortBy === "spend") return b.totalGbp - a.totalGbp;
      if (sortBy === "name") return (a.name || a.email || "").localeCompare(b.name || b.email || "");
      return (b.lastDate || "").localeCompare(a.lastDate || "");
    });

  return (
    <>
    <div className="space-y-4">
      <div className="glass rounded-2xl p-5 flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h3 className="font-semibold">B2B / Managed Clients</h3>
          <p className="text-xs opacity-70 mt-1">
            Every order you place from your portal on behalf of another customer is grouped here.
            Open a client to see their full profile, orders, invoices and status tracking — all inside your own account.
          </p>
        </div>
        <Button variant="hero" size="sm" className="rounded-full shrink-0" onClick={openCreate}>
          <Plus className="w-4 h-4" /> Add client
        </Button>
      </div>


      {/* Toolbar */}
      <div className="glass rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row gap-3">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, email or phone…"
          className="flex-1 rounded-xl"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as ClientSort)}
          className="rounded-xl bg-muted/30 border border-border/40 px-3 py-2 text-sm"
        >
          <option value="recent">Sort: Latest order</option>
          <option value="orders">Sort: Most orders</option>
          <option value="spend">Sort: Highest spend</option>
          <option value="name">Sort: Name (A–Z)</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as ClientStatusFilter)}
          className="rounded-xl bg-muted/30 border border-border/40 px-3 py-2 text-sm"
        >
          <option value="all">Status: All</option>
          <option value="pending">Has pending</option>
          <option value="inProgress">Has in progress</option>
          <option value="completed">Has completed</option>
        </select>
      </div>

      <div className="text-xs opacity-60 px-1">
        Showing <span className="font-semibold opacity-100">{filtered.length}</span> of {clients.length} client{clients.length === 1 ? "" : "s"}
      </div>

      {filtered.length === 0 ? (
        <div className="glass rounded-2xl p-8 text-center text-sm opacity-70">No clients match those filters.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((c) => (
            <button
              key={c.key}
              onClick={() => setSelectedKey(c.key)}
              className="glass rounded-2xl p-4 text-left hover:shadow-glow transition"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-brand grid place-items-center font-semibold text-xs shadow-glow shrink-0">
                  {(c.name || c.email || "?").slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold truncate">{c.name || c.email}</div>
                  <div className="text-xs opacity-70 truncate">{c.email}</div>
                  {c.phone && <div className="text-[11px] opacity-60 mt-0.5 truncate">{c.phone}</div>}
                </div>
                <ChevronRight className="w-4 h-4 opacity-50 shrink-0 mt-1" />
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/40">
                <div className="text-xs">
                  <span className="font-semibold">{c.orders.length}</span>
                  <span className="opacity-60"> order{c.orders.length === 1 ? "" : "s"}</span>
                  <span className="opacity-40"> • </span>
                  <span className="opacity-70">{fmt(c.totalGbp)}</span>
                </div>
                <div className="flex gap-1">
                  {c.statuses.pending > 0 && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300" title="Pending">{c.statuses.pending}P</span>}
                  {c.statuses.inProgress > 0 && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300" title="In progress">{c.statuses.inProgress}IP</span>}
                  {c.statuses.completed > 0 && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300" title="Completed">{c.statuses.completed}C</span>}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
    {dialogs}
    </>
  );
};

// ---- B2B managed-client editor (create / edit) ----
const ManagedClientEditor = ({
  open, onOpenChange, ownerUserId, client, onSaved,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  ownerUserId: string;
  client: ManagedClient | null;
  onSaved: () => Promise<void> | void;
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(client?.name || "");
    setEmail(client?.email || "");
    setPhone(client?.phone || "");
    setCompany(client?.company || "");
    setNotes(client?.notes || "");
  }, [open, client]);

  const isEdit = !!client?.id;

  const save = async () => {
    const trimmedEmail = email.trim();
    if (!name.trim() && !trimmedEmail) {
      toast.error("Give the client at least a name or an email.");
      return;
    }
    setSaving(true);
    const payload: ManagedClientInsert = {
      portal_owner_user_id: ownerUserId,
      name: name.trim() || null,
      email: trimmedEmail || null,
      phone: phone.trim() || null,
      company: company.trim() || null,
      notes: notes.trim() || null,
    };
    const query = isEdit
      ? supabase.from("managed_clients").update(payload).eq("id", client!.id)
      : supabase.from("managed_clients").insert(payload);
    const { error } = await query;
    setSaving(false);
    if (error) {
      const msg = error.code === "23505"
        ? "You already have a client with that email."
        : (error.message || "Could not save client.");
      toast.error(msg);
      return;
    }
    toast.success(isEdit ? "Client updated." : "Client added.");
    await onSaved();
  };

  const remove = async () => {
    if (!client?.id) return;
    if (!confirm("Delete this client? Their orders will remain in your account but will lose the client link.")) return;
    setDeleting(true);
    const { error } = await supabase.from("managed_clients").delete().eq("id", client.id);
    setDeleting(false);
    if (error) { toast.error(error.message || "Delete failed"); return; }
    toast.success("Client removed.");
    await onSaved();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit client" : "Add client"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label className="text-xs opacity-70">Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Client full name" className="mt-1.5" />
          </div>
          <div>
            <Label className="text-xs opacity-70">Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="client@example.com" className="mt-1.5" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs opacity-70">Phone</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+44…" className="mt-1.5" />
            </div>
            <div>
              <Label className="text-xs opacity-70">Company</Label>
              <Input value={company} onChange={(e) => setCompany(e.target.value)} className="mt-1.5" />
            </div>
          </div>
          <div>
            <Label className="text-xs opacity-70">Notes</Label>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="mt-1.5" />
          </div>
          <div className="flex items-center justify-between pt-2">
            {isEdit ? (
              <Button variant="ghost" size="sm" onClick={remove} disabled={deleting} className="text-destructive">
                {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Trash2 className="w-4 h-4" /> Delete</>}
              </Button>
            ) : <span />}
            <Button variant="hero" size="sm" className="rounded-full" onClick={save} disabled={saving}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save</>}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// ---- Merge duplicate clients ----
const MergeClientDialog = ({
  open, onOpenChange, sourceId, candidates, onMerge,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  sourceId: string | null;
  candidates: ManagedClient[];
  onMerge: (targetId: string) => Promise<void> | void;
}) => {
  const [targetId, setTargetId] = useState<string>("");
  useEffect(() => { if (open) setTargetId(""); }, [open]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Merge into another client</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 text-sm">
          <p className="opacity-70">
            All orders from this client will move to the target client, then this duplicate entry will be removed.
          </p>
          <div>
            <Label className="text-xs opacity-70">Target client</Label>
            <select
              value={targetId}
              onChange={(e) => setTargetId(e.target.value)}
              className="mt-1.5 w-full rounded-xl bg-muted/30 border border-border/40 px-3 py-2 text-sm"
            >
              <option value="">Select client…</option>
              {candidates.map((c) => (
                <option key={c.id!} value={c.id!}>
                  {(c.name || c.email || "Unnamed client")}{c.email ? ` — ${c.email}` : ""} ({c.orders.length} order{c.orders.length === 1 ? "" : "s"})
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button variant="hero" size="sm" className="rounded-full" disabled={!targetId || !sourceId} onClick={() => targetId && onMerge(targetId)}>
              <Combine className="w-4 h-4" /> Merge
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};


const ClientOrdersSection = ({ rows, onBrowse, ownerEmail, onOpenClient }: { rows: ClientOrder[]; onBrowse: () => void; ownerEmail?: string; onOpenClient?: (email: string) => void }) => {
  const fmt = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n || 0);
  const [selected, setSelected] = useState<ClientOrder | null>(null);
  if (rows.length === 0) return <EmptyState icon={ShoppingBag} title="No orders yet" description="Your service orders will appear here automatically once placed." action={<Button variant="hero" className="rounded-full" onClick={onBrowse}>Place First Order</Button>} />;
  return (
    <div className="space-y-3">
      <p className="text-sm opacity-70">Tap an order to view its progress and details.</p>
      {rows.map((o) => {
        const custEmail = (o.customer_email || "").toLowerCase();
        const isB2B = !!ownerEmail && custEmail && custEmail !== ownerEmail;
        return (
        <div
          key={o.id}
          className={`w-full text-left glass rounded-xl p-4 flex items-center justify-between gap-3 flex-wrap hover:bg-white/5 transition ${isB2B ? "ring-1 ring-primary/25" : ""}`}
        >
          <button type="button" onClick={() => setSelected(o)} className="min-w-0 flex-1 text-left">
            <div className="text-[10px] uppercase tracking-wider opacity-50 mb-0.5">
              {isB2B ? "B2B Order #" : "Order #"}
            </div>
            <div className="font-mono font-semibold text-primary">{o.order_ref || "Reference pending"}</div>
            <div className="text-sm">{o.service}</div>
            <div className="text-xs opacity-60">{o.order_date} • {fmt(Number(o.amount_gbp))}</div>
            {isB2B && (
              <div className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-primary bg-primary/15 rounded-full px-2 py-0.5">
                <UserCircle2 className="w-3 h-3" /> For client: {o.customer_name || o.customer_email}
              </div>
            )}
          </button>
          <div className="flex flex-col items-end gap-2">
            <StatusBadge status={o.status} />
            {isB2B && onOpenClient && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onOpenClient(custEmail); }}
                className="text-[11px] text-primary hover:underline inline-flex items-center gap-0.5"
              >
                Open client <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
        );
      })}
      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-md">
          {selected && (() => {
            const idx = stageIndex(selected.status);
            const cancelled = idx < 0;
            return (
              <>
                <DialogHeader>
                  <DialogTitle className="font-mono text-primary">{selected.order_ref || "Order"}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-semibold">{selected.service}</div>
                    <div className="text-xs opacity-60 mt-1">{selected.order_date} • {fmt(Number(selected.amount_gbp))}</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-[11px] uppercase tracking-wider opacity-60">Progress</div>
                    {cancelled ? (
                      <div className="rounded-lg bg-rose-500/10 text-rose-300 px-3 py-2 text-sm ring-1 ring-rose-400/30">This order has been cancelled.</div>
                    ) : (
                      <div className="space-y-2">
                        {ORDER_STAGES.map((stage, i) => {
                          const done = i < idx;
                          const active = i === idx;
                          return (
                            <div key={stage.key} className="flex items-center gap-3">
                              {done ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : active ? <Clock className="w-5 h-5 text-amber-400" /> : <Circle className="w-5 h-5 opacity-40" />}
                              <span className={done ? "text-emerald-200" : active ? "text-amber-200 font-medium" : "opacity-50"}>{stage.label}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  {selected.notes && (
                    <div>
                      <div className="text-[11px] uppercase tracking-wider opacity-60 mb-1">Notes</div>
                      <div className="text-sm opacity-80 whitespace-pre-wrap">{selected.notes}</div>
                    </div>
                  )}
                  {selected.__invoice_pdf && (
                    <div>
                      <div className="text-[11px] uppercase tracking-wider opacity-60 mb-1">Deliverables</div>
                      <button
                        type="button"
                        onClick={async () => {
                          const { data, error } = await supabase.storage
                            .from("invoices")
                            .createSignedUrl(selected.__invoice_pdf, 60 * 60);
                          if (error || !data?.signedUrl) {
                            toast.error("Could not open invoice — please try again.");
                            return;
                          }
                          window.open(data.signedUrl, "_blank", "noopener,noreferrer");
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                      >
                        <Download className="w-4 h-4" /> Invoice {selected.__invoice_number || ""}
                      </button>
                    </div>
                  )}
                  <div className="text-xs opacity-60">Current status: <StatusBadge status={selected.status} /></div>
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>
    </div>
  );
};

const ClientSubscriptionsSection = ({ rows, onBrowse }: { rows: ClientSubscription[]; onBrowse: () => void }) => {
  const fmt = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n || 0);
  const fmtDate = (d: string | null) => d ? new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "—";
  if (rows.length === 0) return <EmptyState icon={CalendarDays} title="No active subscriptions" description="Recurring services like address renewals will appear here automatically." action={<Button variant="hero" className="rounded-full" onClick={onBrowse}>Browse Services</Button>} />;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h3 className="text-lg font-semibold">My Subscriptions</h3>
          <p className="text-sm opacity-70">Manage recurring services, view renewal dates and take action on each subscription.</p>
        </div>
        <Button variant="hero" size="sm" className="rounded-full" onClick={onBrowse}>Browse Services</Button>
      </div>

      {/* Desktop table */}
      <div className="glass rounded-2xl overflow-hidden hidden md:block">
        <table className="w-full text-sm">
          <thead className="bg-primary/5 text-left text-xs uppercase tracking-wider opacity-80">
            <tr>
              <th className="px-5 py-3 font-semibold">Subscription</th>
              <th className="px-5 py-3 font-semibold">Status</th>
              <th className="px-5 py-3 font-semibold">Start Date</th>
              <th className="px-5 py-3 font-semibold">Next Payment</th>
              <th className="px-5 py-3 font-semibold">Total</th>
              <th className="px-5 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {rows.map((s) => (
              <tr key={s.id} className="hover:bg-primary/5 transition-colors">
                <td className="px-5 py-4">
                  <div className="font-mono text-xs text-primary">#{String(s.id).slice(0, 8).toUpperCase()}</div>
                  <div className="font-semibold">{s.plan_name}</div>
                </td>
                <td className="px-5 py-4"><StatusBadge status={s.status} /></td>
                <td className="px-5 py-4 whitespace-nowrap">{fmtDate(s.start_date)}</td>
                <td className="px-5 py-4 whitespace-nowrap">{fmtDate(s.next_billing || s.renewal_date)}</td>
                <td className="px-5 py-4 whitespace-nowrap font-semibold">{fmt(Number(s.price_gbp))} <span className="opacity-60 font-normal text-xs">/ {s.period}</span></td>
                <td className="px-5 py-4 text-right">
                  <Button size="sm" variant="outline" className="rounded-full">View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {rows.map((s) => (
          <div key={s.id} className="glass rounded-xl p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] text-primary">#{String(s.id).slice(0, 8).toUpperCase()}</div>
                <div className="font-semibold">{s.plan_name}</div>
              </div>
              <StatusBadge status={s.status} />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div><div className="opacity-60">Start</div><div className="font-medium">{fmtDate(s.start_date)}</div></div>
              <div><div className="opacity-60">Next Payment</div><div className="font-medium">{fmtDate(s.next_billing || s.renewal_date)}</div></div>
              <div className="col-span-2"><div className="opacity-60">Total</div><div className="font-semibold">{fmt(Number(s.price_gbp))} <span className="opacity-60 font-normal">/ {s.period}</span></div></div>
            </div>
            <Button size="sm" variant="outline" className="rounded-full w-full">View</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

const ClientWalletSection = ({ rows, balance }: { rows: ClientWalletTransaction[]; balance: number }) => {
  const fmt = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n || 0);
  return <div className="space-y-5"><div className="glass rounded-2xl p-6"><div className="text-xs opacity-70">Current Balance</div><div className="text-3xl font-semibold mt-1">{fmt(balance)}</div></div>{rows.length === 0 ? <EmptyState icon={Wallet} title="No transactions yet" description="Wallet top-ups, payments and refunds will be tracked here automatically." /> : <div className="space-y-3">{rows.map((w) => <div key={w.id} className="glass rounded-xl p-4 flex items-center justify-between gap-3"><div><div className="font-medium">{w.description}</div><div className="text-xs opacity-60">{w.txn_ref} • {w.txn_date} • {w.txn_type}</div></div><div className="font-semibold">{fmt(Number(w.amount_gbp))}</div></div>)}</div>}</div>;
};

const ClientTicketsSection = ({ rows, onOpen }: { rows: ClientTicket[]; onOpen: () => void }) => {
  if (rows.length === 0) return <EmptyState icon={Ticket} title="No support tickets" description="Any support requests you raise will be tracked here with replies from our team." action={<Button variant="hero" className="rounded-full" onClick={onOpen}>Open a Ticket</Button>} />;
  return <div className="space-y-3"><div className="flex justify-end"><Button variant="hero" size="sm" className="rounded-full" onClick={onOpen}>Open Ticket</Button></div>{rows.map((t) => <div key={t.id} className="glass rounded-xl p-4"><div className="flex items-center justify-between gap-3 flex-wrap"><div><div className="font-mono text-xs text-primary">{t.ticket_ref}</div><div className="font-semibold">{t.subject}</div></div><StatusBadge status={t.status} /></div><p className="text-sm opacity-75 mt-2 line-clamp-2">{t.message}</p><div className="text-xs opacity-60 mt-2">{new Date(t.created_at).toLocaleString()}</div></div>)}</div>;
};

const ClientDocumentsSection = ({ userId }: { userId: string }) => {
  const [rows, setRows] = useState<ClientDocument[] | null>(null);
  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("client_documents")
        .select("*")
        .eq("user_id", userId)
        .order("doc_date", { ascending: false });
      setRows(data || []);
    })();
  }, [userId]);

  const download = async (path: string, name: string) => {
    const { data, error } = await supabase.storage.from("client-docs").createSignedUrl(path, 60, { download: name || true });
    if (error) { toast.error(error.message); return; }
    window.location.href = data.signedUrl;
  };

  if (rows === null) return <div className="glass rounded-2xl p-10 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto opacity-60" /></div>;
  if (rows.length === 0) return (
    <EmptyState icon={FileText} title="No documents yet" description="Certificates, memorandums, confirmation statements and letters will be available to download here." />
  );

  return (
    <div className="space-y-3">
      <p className="text-sm opacity-70">Documents uploaded by DigiFormation. You can download them but cannot edit.</p>
      {rows.map((d) => (
        <div key={d.id} className="glass rounded-xl p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-5 h-5 opacity-70 shrink-0" />
            <div className="min-w-0">
              <div className="font-medium truncate">{d.name}</div>
              <div className="text-xs opacity-60">{[d.file_type, d.file_size, d.doc_date].filter(Boolean).join(" • ")}</div>
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={() => download(d.file_url, d.name)} disabled={!d.file_url}>
            <Download className="w-4 h-4 mr-2" />Download
          </Button>
        </div>
      ))}
    </div>
  );
};

const ClientInvoicesSection = ({ userId }: { userId: string }) => {
  const [rows, setRows] = useState<ClientInvoice[] | null>(null);
  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("invoices")
        .select("*")
        .eq("user_id", userId)
        .order("issue_date", { ascending: false });
      setRows(data || []);
    })();
  }, [userId]);

  if (rows === null) return <div className="glass rounded-2xl p-10 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto opacity-60" /></div>;
  if (rows.length === 0) return (
    <EmptyState icon={FileText} title="No invoices yet" description="Invoices for your purchased services will appear here. You can download each one as a PDF." />
  );

  const fmt = (n: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(n || 0);

  return (
    <div className="space-y-3">
      <p className="text-sm opacity-70">Your invoices. Read-only — download as PDF for your records.</p>
      {rows.map((i) => (
        <div key={i.id} className="glass rounded-xl p-4 flex items-center justify-between gap-3 flex-wrap">
          <div className="min-w-0">
            <div className="font-mono font-semibold text-primary">{i.invoice_number}</div>
            <div className="text-sm truncate">{i.service_description}</div>
            <div className="text-xs opacity-60">Issued {i.issue_date} • {i.status} • {fmt(Number(i.total_gbp))}</div>
          </div>
          <Button size="sm" variant="outline" onClick={() => downloadInvoicePdf(i)}>
            <Download className="w-4 h-4 mr-2" />Download PDF
          </Button>
        </div>
      ))}
    </div>
  );
};

const OpenTicketForm = ({ userId, onSubmitted }: { userId: string; onSubmitted: () => void }) => {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subject.trim().length < 3) return toast.error("Subject too short");
    if (message.trim().length < 10) return toast.error("Please describe your issue (min 10 chars)");
    setSubmitting(true);
    const ref = `TKT-${Date.now().toString().slice(-6)}`;
    const trimmedSubject = subject.trim().slice(0, 200);
    const trimmedMessage = message.trim().slice(0, 5000);
    const { error } = await supabase.from("client_tickets").insert({
      user_id: userId,
      ticket_ref: ref,
      subject: trimmedSubject,
      message: trimmedMessage,
    });
    setSubmitting(false);
    if (error) return toast.error(error.message);
    // Send ticket confirmation email
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.email) {
      const { data: prof } = await supabase.from("profiles").select("full_name").eq("user_id", userId).maybeSingle();
      supabase.functions.invoke("send-transactional-email", {
        body: {
          templateName: "ticket-received",
          recipientEmail: user.email,
          idempotencyKey: `ticket-${ref}`,
          templateData: { customerName: prof?.full_name, ticketRef: ref, subject: trimmedSubject, message: trimmedMessage },
        },
      }).catch(console.error);
    }
    toast.success(`Ticket ${ref} submitted`);
    setSubject(""); setMessage("");
    onSubmitted();
  };

  return (
    <form onSubmit={submit} className="glass rounded-2xl p-6 sm:p-8 space-y-5 max-w-2xl">
      <div>
        <Label htmlFor="sub">Subject</Label>
        <Input id="sub" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Address forwarding query" className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="msg">Message</Label>
        <Textarea id="msg" value={message} onChange={(e) => setMessage(e.target.value)} rows={6} placeholder="Describe your issue in detail..." className="mt-1.5" />
      </div>
      <Button type="submit" variant="hero" className="rounded-full" disabled={submitting}>
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />} Submit Ticket
      </Button>
      <p className="text-xs opacity-70">Our team typically responds within 24 hours at <a href="mailto:info@digiformation.co.uk" className="underline">info@digiformation.co.uk</a>.</p>
    </form>
  );
};


export default Dashboard;
