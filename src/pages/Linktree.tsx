import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSeo } from "@/lib/seo";
import { LINKTREE_PROFILE, LINKTREE_LINKS, type LinktreeItem } from "@/config/linktree";
import { PlatformIcon3D } from "@/components/linktree/PlatformIcon3D";
import logoOfficial from "@/assets/digiformation-logo-official.png";
import founderImg from "@/assets/founder-haroon.webp";
import { trackLinktreeClick } from "@/lib/linktree-analytics";
import {
  ArrowUpRight,
  CheckCircle2,
  Share2,
  Copy,
  Check,
  ShieldCheck,
  Globe,
} from "lucide-react";
import { toast } from "sonner";

// Per-platform hover glow & accent styling maps for clean white cards
const PLATFORM_THEMES: Record<
  LinktreeItem["icon"],
  {
    borderHover: string;
    shadowHover: string;
    badgeStyle: string;
    arrowHover: string;
  }
> = {
  website: {
    borderHover: "hover:border-sky-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(14,165,233,0.25)]",
    badgeStyle: "bg-sky-50 text-sky-700 border-sky-200",
    arrowHover: "group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600",
  },
  whatsapp: {
    borderHover: "hover:border-emerald-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(37,211,102,0.25)]",
    badgeStyle: "bg-emerald-50 text-emerald-700 border-emerald-200",
    arrowHover: "group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600",
  },
  facebook: {
    borderHover: "hover:border-blue-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(37,99,235,0.25)]",
    badgeStyle: "bg-blue-50 text-blue-700 border-blue-200",
    arrowHover: "group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600",
  },
  instagram: {
    borderHover: "hover:border-pink-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(225,48,108,0.25)]",
    badgeStyle: "bg-pink-50 text-pink-700 border-pink-200",
    arrowHover: "group-hover:bg-pink-600 group-hover:text-white group-hover:border-pink-600",
  },
  youtube: {
    borderHover: "hover:border-red-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(239,68,68,0.25)]",
    badgeStyle: "bg-red-50 text-red-700 border-red-200",
    arrowHover: "group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600",
  },
  linkedin: {
    borderHover: "hover:border-sky-600",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(10,102,194,0.25)]",
    badgeStyle: "bg-sky-50 text-sky-800 border-sky-300",
    arrowHover: "group-hover:bg-sky-700 group-hover:text-white group-hover:border-sky-700",
  },
  threads: {
    borderHover: "hover:border-zinc-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(0,0,0,0.2)]",
    badgeStyle: "bg-zinc-100 text-zinc-800 border-zinc-300",
    arrowHover: "group-hover:bg-zinc-900 group-hover:text-white group-hover:border-zinc-900",
  },
  x: {
    borderHover: "hover:border-zinc-600",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(0,0,0,0.2)]",
    badgeStyle: "bg-zinc-100 text-black border-zinc-300",
    arrowHover: "group-hover:bg-black group-hover:text-white group-hover:border-black",
  },
  pinterest: {
    borderHover: "hover:border-rose-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(230,0,35,0.25)]",
    badgeStyle: "bg-rose-50 text-rose-700 border-rose-200",
    arrowHover: "group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600",
  },
  github: {
    borderHover: "hover:border-purple-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(168,85,247,0.25)]",
    badgeStyle: "bg-purple-50 text-purple-700 border-purple-200",
    arrowHover: "group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-600",
  },
  "companies-house": {
    borderHover: "hover:border-amber-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(245,158,11,0.25)]",
    badgeStyle: "bg-amber-50 text-amber-800 border-amber-300",
    arrowHover: "group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600",
  },
  email: {
    borderHover: "hover:border-cyan-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(6,182,212,0.25)]",
    badgeStyle: "bg-cyan-50 text-cyan-800 border-cyan-200",
    arrowHover: "group-hover:bg-cyan-600 group-hover:text-white group-hover:border-cyan-600",
  },
  digibizos: {
    borderHover: "hover:border-violet-500",
    shadowHover: "hover:shadow-[0_14px_32px_rgba(147,51,234,0.25)]",
    badgeStyle: "bg-violet-50 text-violet-800 border-violet-200",
    arrowHover: "group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-600",
  },
};

export default function Linktree() {
  const [copied, setCopied] = useState(false);
  const [activeAvatar, setActiveAvatar] = useState<"logo" | "founder">("logo");

  // Auto-alternate profile picture every 5 seconds (5s Logo ↔ 5s Muhammad Haroon)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAvatar((prev) => (prev === "logo" ? "founder" : "logo"));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const toggleAvatar = () => {
    setActiveAvatar((prev) => (prev === "logo" ? "founder" : "logo"));
  };

  useSeo({
    title: "DigiFormation LTD | Official Links & Social Channels",
    description:
      "Connect with DigiFormation LTD on WhatsApp, Facebook, Instagram, YouTube, LinkedIn, X, GitHub, and verify our official UK Companies House registration (#16994903).",
    path: "/linktree",
    type: "website",
  });

  const handleShare = async () => {
    const url = "https://www.digiformation.co.uk/linktree";
    if (navigator.share) {
      try {
        await navigator.share({
          title: "DigiFormation LTD — Official Links",
          text: "From Business Setup to Success • Official DigiFormation Channels & Verification",
          url,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy link");
    }
  };

  return (
    <div className="min-h-screen bg-[#07090D] text-white selection:bg-white/20 selection:text-white relative overflow-x-hidden font-sans">
      {/* Dynamic Ambient Background Sheen */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Top Metallic Spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[380px] bg-gradient-to-b from-slate-400/[0.09] via-slate-600/[0.04] to-transparent blur-3xl rounded-full" />
        {/* Ambient Sky Blue Halo */}
        <div className="absolute top-72 left-1/2 -translate-x-1/2 w-[550px] h-[340px] bg-sky-500/[0.04] blur-3xl rounded-full" />
        {/* Subtle Luxury Grid Texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
      </div>

      {/* Main Centred Container */}
      <main className="relative z-10 max-w-[540px] w-full mx-auto px-4 py-8 sm:py-14 flex flex-col items-center">
        {/* Top Header Navigation Bar */}
        <div className="w-full flex items-center justify-between mb-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-slate-300 hover:text-white transition-all backdrop-blur-md active:scale-95"
          >
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>Website</span>
          </Link>

          <button
            onClick={handleShare}
            aria-label="Share DigiFormation Linktree"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs font-semibold text-white/90 hover:text-white transition-all backdrop-blur-md shadow-sm active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied Link</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Share Profile</span>
              </>
            )}
          </button>
        </div>

        {/* Profile Header */}
        <header className="flex flex-col items-center text-center w-full mb-8">
          {/* 3D Glass Emblem Container with 30s Auto-Alternating Profile (30s Logo ↔ 30s Muhammad Haroon) */}
          <div className="relative mb-5 group flex flex-col items-center">
            {/* Soft Ambient Radial Halo */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-sky-500/25 via-white/15 to-indigo-500/25 blur-lg opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Double Chamfered 3D Ring — Clickable to alternate immediately */}
            <button
              type="button"
              onClick={toggleAvatar}
              title={
                activeAvatar === "logo"
                  ? "Showing DigiFormation Logo (Auto-switches to Muhammad Haroon every 5s • Click to toggle)"
                  : "Showing Muhammad Haroon — Founder & Director (Auto-switches to Logo every 5s • Click to toggle)"
              }
              className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-b from-white/40 via-white/15 to-transparent shadow-[0_16px_36px_rgba(0,0,0,0.85),inset_0_1.5px_2px_rgba(255,255,255,0.5)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-400/50 block group-hover:scale-[1.03] active:scale-95 transition-transform duration-300"
            >
              <div className="relative w-full h-full rounded-full bg-gradient-to-b from-[#131722] to-[#0A0D14] overflow-hidden border border-white/15 shadow-inner">
                {/* Layer 1: Official DigiFormation Metallic Chrome Logo */}
                <div
                  className={`absolute inset-0 flex items-center justify-center p-3.5 transition-all duration-700 ease-in-out ${
                    activeAvatar === "logo"
                      ? "opacity-100 scale-100 z-10 pointer-events-auto"
                      : "opacity-0 scale-90 z-0 pointer-events-none"
                  }`}
                >
                  <img
                    src={logoOfficial}
                    alt="DigiFormation LTD Official Logo"
                    className="w-full h-full object-contain filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)]"
                    width={128}
                    height={128}
                    loading="eager"
                  />
                </div>

                {/* Layer 2: Founder Muhammad Haroon Executive Portrait */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ease-in-out ${
                    activeAvatar === "founder"
                      ? "opacity-100 scale-100 z-10 pointer-events-auto"
                      : "opacity-0 scale-90 z-0 pointer-events-none"
                  }`}
                >
                  <img
                    src={founderImg}
                    alt="Muhammad Haroon — Founder & Director of DigiFormation LTD"
                    className="w-full h-full object-cover object-top filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)]"
                    width={128}
                    height={128}
                    loading="eager"
                  />
                </div>
              </div>

              {/* Official Verification Check Badge */}
              <div
                title={
                  activeAvatar === "founder"
                    ? "Muhammad Haroon — Founder & Director (#16994903)"
                    : "Verified UK Registered Entity (#16994903)"
                }
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#0F172A] p-0.5 border border-sky-400/60 shadow-[0_4px_12px_rgba(0,0,0,0.9)] flex items-center justify-center group-hover:scale-110 transition-transform z-20"
              >
                <CheckCircle2 className="w-5 h-5 text-sky-400 fill-sky-400/20" />
              </div>
            </button>

            {/* Subtle 5s Cycle Indicator Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-2.5 z-20">
              <button
                type="button"
                onClick={() => setActiveAvatar("logo")}
                title="DigiFormation Logo (5s)"
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeAvatar === "logo"
                    ? "w-5 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label="Logo avatar view"
              />
              <button
                type="button"
                onClick={() => setActiveAvatar("founder")}
                title="Muhammad Haroon — Founder (5s)"
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeAvatar === "founder"
                    ? "w-5 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
                aria-label="Founder avatar view"
              />
            </div>
          </div>

          {/* Brand Name */}
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2 mb-1.5">
            <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
              {LINKTREE_PROFILE.name}
            </span>
          </h1>

          {/* Official Slogan */}
          <p className="text-sm sm:text-[15px] font-semibold text-slate-300 tracking-wide mb-2.5">
            {LINKTREE_PROFILE.slogan}
          </p>

          {/* 2-3 Line Generic Services Description */}
          <p className="max-w-md sm:max-w-lg text-xs sm:text-[13px] leading-relaxed text-slate-300/90 font-medium px-2 mb-4 text-center">
            {LINKTREE_PROFILE.bio}
          </p>

          {/* Verification Badge + Quick CTA */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
            <a
              href={LINKTREE_PROFILE.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="linktree-top-pill text-on-light inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-300 hover:border-slate-400 text-xs font-bold text-black transition-all shadow-sm group"
              style={{ color: "#000000", backgroundColor: "#ffffff" }}
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
              <span className="text-black font-bold" style={{ color: "#000000" }}>UK Registered #{LINKTREE_PROFILE.registrationNumber}</span>
              <span className="text-slate-400">•</span>
              <span className="text-black font-bold group-hover:underline" style={{ color: "#000000" }}>Verify on GOV.UK</span>
            </a>

            <a
              href="https://wa.me/923164467464"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackLinktreeClick({
                id: "whatsapp",
                title: "WhatsApp Direct Advisory (Top Quick Action)",
                subtitle: "+92 316 4467464",
                url: "https://wa.me/923164467464",
                icon: "whatsapp",
              })}
              className="linktree-top-pill text-on-light inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-emerald-500/50 hover:border-emerald-600 text-xs font-bold text-black transition-all shadow-sm group"
              style={{ color: "#000000", backgroundColor: "#ffffff" }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-black font-bold" style={{ color: "#000000" }}>Direct WhatsApp</span>
            </a>
          </div>
        </header>

        {/* Links Stack — Distinct, Beautifully Separated & Highlighted */}
        <section className="w-full space-y-3.5 mb-10" aria-label="Official Links Directory">
          {LINKTREE_LINKS.map((item, index) => {
            const theme = PLATFORM_THEMES[item.icon] || PLATFORM_THEMES.website;

            return (
              <a
                key={item.id}
                href={item.url}
                target={item.url.startsWith("mailto:") ? undefined : "_blank"}
                rel={item.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                onClick={() => trackLinktreeClick(item)}
                className={`group relative flex items-center justify-between p-3.5 sm:p-4 rounded-2xl transition-all duration-300 bg-white border text-on-light linktree-card ${
                  item.highlight
                    ? "border-sky-400 ring-2 ring-sky-400/50 shadow-[0_12px_28px_-3px_rgba(14,165,233,0.3),0_2px_6px_rgba(0,0,0,0.08)]"
                    : "border-slate-200/90 shadow-[0_8px_24px_-4px_rgba(0,0,0,0.35),0_2px_6px_rgba(0,0,0,0.08)]"
                } ${theme.borderHover} ${theme.shadowHover} hover:scale-[1.02] hover:-translate-y-1 active:scale-[0.985]`}
                style={{ backgroundColor: "#ffffff" }}
              >
                {/* Left Side: 3D Platform Icon + Title + Description */}
                <div className="flex items-center gap-3.5 min-w-0 pr-2">
                  <PlatformIcon3D icon={item.icon} size={48} />
                  
                  <div className="flex flex-col min-w-0 text-left">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="linktree-card-title text-[15px] sm:text-base font-extrabold tracking-tight transition-colors text-black"
                        style={{ color: "#000000" }}
                      >
                        {item.title}
                      </span>
                      {item.badge && (
                        <span
                          className="linktree-card-badge inline-flex items-center text-[10px] sm:text-[10.5px] font-black uppercase px-2.5 py-0.5 rounded-md border border-black bg-white shadow-xs tracking-wider shrink-0 text-black"
                          style={{
                            color: "#000000",
                            backgroundColor: "#ffffff",
                            borderColor: "#000000",
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span
                      className="linktree-card-subtitle text-xs sm:text-[13px] font-bold transition-colors truncate text-black"
                      style={{ color: "#000000" }}
                    >
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                {/* Right Side: Distinct Circular Navigation Action */}
                <div
                  className={`shrink-0 w-8 h-8 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center transition-all duration-300 ${theme.arrowHover} group-hover:scale-105 shadow-sm linktree-card-arrow text-black`}
                  style={{ color: "#000000" }}
                >
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 text-black" style={{ color: "#000000" }} />
                </div>
              </a>
            );
          })}
        </section>
      </main>
    </div>
  );
}
