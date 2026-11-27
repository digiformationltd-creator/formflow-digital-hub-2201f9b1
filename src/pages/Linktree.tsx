import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSeo } from "@/lib/seo";
import { LINKTREE_PROFILE, LINKTREE_LINKS, type LinktreeItem } from "@/config/linktree";
import { PlatformIcon3D } from "@/components/linktree/PlatformIcon3D";
import logoOfficial from "@/assets/digiformation-logo-official.png";
import {
  ArrowUpRight,
  CheckCircle2,
  Share2,
  Copy,
  Check,
  Building2,
  ShieldCheck,
  Globe,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";

// Per-platform hover glow & accent styling maps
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
    borderHover: "hover:border-sky-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(14,165,233,0.3)]",
    badgeStyle: "bg-sky-500/20 text-sky-300 border-sky-400/30",
    arrowHover: "group-hover:text-sky-300 group-hover:bg-sky-500/20",
  },
  whatsapp: {
    borderHover: "hover:border-emerald-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(37,211,102,0.35)]",
    badgeStyle: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
    arrowHover: "group-hover:text-emerald-300 group-hover:bg-emerald-500/20",
  },
  facebook: {
    borderHover: "hover:border-blue-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(37,99,235,0.3)]",
    badgeStyle: "bg-blue-500/20 text-blue-300 border-blue-400/30",
    arrowHover: "group-hover:text-blue-300 group-hover:bg-blue-500/20",
  },
  instagram: {
    borderHover: "hover:border-pink-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(225,48,108,0.35)]",
    badgeStyle: "bg-pink-500/20 text-pink-300 border-pink-400/30",
    arrowHover: "group-hover:text-pink-300 group-hover:bg-pink-500/20",
  },
  youtube: {
    borderHover: "hover:border-red-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(239,68,68,0.35)]",
    badgeStyle: "bg-red-500/20 text-red-300 border-red-400/30",
    arrowHover: "group-hover:text-red-300 group-hover:bg-red-500/20",
  },
  linkedin: {
    borderHover: "hover:border-sky-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(10,102,194,0.3)]",
    badgeStyle: "bg-sky-600/20 text-sky-200 border-sky-400/30",
    arrowHover: "group-hover:text-sky-300 group-hover:bg-sky-500/20",
  },
  threads: {
    borderHover: "hover:border-zinc-300/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(255,255,255,0.2)]",
    badgeStyle: "bg-zinc-500/20 text-zinc-300 border-zinc-400/30",
    arrowHover: "group-hover:text-white group-hover:bg-white/20",
  },
  x: {
    borderHover: "hover:border-white/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(255,255,255,0.2)]",
    badgeStyle: "bg-white/15 text-white border-white/25",
    arrowHover: "group-hover:text-white group-hover:bg-white/20",
  },
  pinterest: {
    borderHover: "hover:border-rose-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(230,0,35,0.35)]",
    badgeStyle: "bg-rose-500/20 text-rose-300 border-rose-400/30",
    arrowHover: "group-hover:text-rose-300 group-hover:bg-rose-500/20",
  },
  github: {
    borderHover: "hover:border-purple-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(168,85,247,0.3)]",
    badgeStyle: "bg-purple-500/20 text-purple-300 border-purple-400/30",
    arrowHover: "group-hover:text-purple-300 group-hover:bg-purple-500/20",
  },
  "companies-house": {
    borderHover: "hover:border-amber-400/70",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(245,158,11,0.35)]",
    badgeStyle: "bg-amber-500/20 text-amber-300 border-amber-400/30",
    arrowHover: "group-hover:text-amber-300 group-hover:bg-amber-500/20",
  },
  email: {
    borderHover: "hover:border-cyan-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(6,182,212,0.3)]",
    badgeStyle: "bg-cyan-500/20 text-cyan-300 border-cyan-400/30",
    arrowHover: "group-hover:text-cyan-300 group-hover:bg-cyan-500/20",
  },
  digibizos: {
    borderHover: "hover:border-violet-400/60",
    shadowHover: "hover:shadow-[0_12px_32px_-4px_rgba(147,51,234,0.35)]",
    badgeStyle: "bg-violet-500/20 text-violet-300 border-violet-400/30",
    arrowHover: "group-hover:text-violet-300 group-hover:bg-violet-500/20",
  },
};

export default function Linktree() {
  const [copied, setCopied] = useState(false);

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
          {/* 3D Glass Emblem Container for Official Logo */}
          <div className="relative mb-5 group">
            {/* Soft Ambient Radial Halo */}
            <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-sky-500/25 via-white/15 to-indigo-500/25 blur-lg opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Double Chamfered 3D Ring */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-b from-white/40 via-white/15 to-transparent shadow-[0_16px_36px_rgba(0,0,0,0.85),inset_0_1.5px_2px_rgba(255,255,255,0.5)]">
              <div className="w-full h-full rounded-full bg-gradient-to-b from-[#131722] to-[#0A0D14] flex items-center justify-center overflow-hidden p-4 border border-white/15 shadow-inner">
                <img
                  src={logoOfficial}
                  alt="DigiFormation LTD Official Logo"
                  className="w-full h-full object-contain filter drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-300"
                  width={128}
                  height={128}
                  loading="eager"
                />
              </div>
            </div>

            {/* Official Verification Check Badge */}
            <div
              title="Verified UK Registered Entity (#16994903)"
              className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#0F172A] p-0.5 border border-sky-400/60 shadow-[0_4px_12px_rgba(0,0,0,0.9)] flex items-center justify-center group-hover:scale-110 transition-transform"
            >
              <CheckCircle2 className="w-5 h-5 text-sky-400 fill-sky-400/20" />
            </div>
          </div>

          {/* Brand Name */}
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2 mb-1.5">
            <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
              {LINKTREE_PROFILE.name}
            </span>
          </h1>

          {/* Official Slogan */}
          <p className="text-sm sm:text-[15px] font-semibold text-slate-300 tracking-wide mb-3.5">
            {LINKTREE_PROFILE.slogan}
          </p>

          {/* Verification Badge + Quick CTA */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
            <a
              href={LINKTREE_PROFILE.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 hover:border-amber-400/60 text-xs font-semibold text-slate-200 hover:text-white transition-all shadow-inner group"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>UK Registered #{LINKTREE_PROFILE.registrationNumber}</span>
              <span className="text-slate-600">•</span>
              <span className="text-amber-300 group-hover:underline">Verify on GOV.UK</span>
            </a>

            <a
              href="https://wa.me/923164467464"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 hover:border-emerald-400/60 text-xs font-semibold text-emerald-300 hover:text-white transition-all shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Direct WhatsApp</span>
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
                className={`group relative flex items-center justify-between p-3.5 sm:p-4 rounded-2xl transition-all duration-300 border backdrop-blur-xl ${
                  item.highlight
                    ? "bg-gradient-to-r from-[#171F2D]/95 via-[#111622]/95 to-[#0B0F17]/95 border-sky-500/35 shadow-[0_8px_24px_-4px_rgba(14,165,233,0.2),inset_0_1px_1px_rgba(255,255,255,0.2)]"
                    : "bg-gradient-to-r from-[#121620]/95 via-[#0E121A]/90 to-[#0A0D14]/95 border-white/10 shadow-[0_6px_20px_-4px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.08)]"
                } ${theme.borderHover} ${theme.shadowHover} hover:scale-[1.02] hover:-translate-y-0.5 active:scale-[0.985]`}
              >
                {/* Physical Glass Top Specular Edge Highlight */}
                <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-t-2xl pointer-events-none" />

                {/* Left Side: 3D Platform Icon + Title + Description */}
                <div className="flex items-center gap-3.5 min-w-0 pr-2">
                  <PlatformIcon3D icon={item.icon} size={48} />
                  
                  <div className="flex flex-col min-w-0 text-left">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[15px] sm:text-base font-bold text-white tracking-tight group-hover:text-white transition-colors">
                        {item.title}
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border tracking-wider ${theme.badgeStyle}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs sm:text-[13px] text-slate-300/80 group-hover:text-slate-200 transition-colors truncate">
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                {/* Right Side: Distinct Circular 3D Navigation Action */}
                <div
                  className={`shrink-0 w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 transition-all duration-300 ${theme.arrowHover} group-hover:scale-105 group-hover:border-white/30`}
                >
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </div>
              </a>
            );
          })}
        </section>

        {/* Bottom Corporate Footnote & Verification */}
        <footer className="w-full text-center flex flex-col items-center gap-3.5 pt-7 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Building2 className="w-4 h-4 text-slate-400" />
            <span>{LINKTREE_PROFILE.address}</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <Link
              to="/"
              className="text-sky-300 hover:text-white transition-colors flex items-center gap-1 hover:underline"
            >
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span>Visit Official Website</span>
            </Link>
            <span className="text-slate-600">•</span>
            <a
              href={`mailto:${LINKTREE_PROFILE.supportEmail}`}
              className="text-slate-300 hover:text-white transition-colors hover:underline"
            >
              {LINKTREE_PROFILE.supportEmail}
            </a>
          </div>

          <p className="text-[11px] text-slate-500 mt-1">
            © {new Date().getFullYear()} DigiFormation LTD. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
