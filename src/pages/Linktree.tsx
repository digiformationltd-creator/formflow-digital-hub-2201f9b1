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
} from "lucide-react";
import { toast } from "sonner";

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
        {/* Subtle top spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[340px] bg-gradient-to-b from-slate-400/[0.08] via-slate-600/[0.03] to-transparent blur-3xl rounded-full" />
        {/* Secondary ambient blue accent glow */}
        <div className="absolute top-64 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-sky-500/[0.03] blur-3xl rounded-full" />
        {/* Deep luxury grid texture */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />
      </div>

      {/* Main Centred Container */}
      <main className="relative z-10 max-w-[520px] w-full mx-auto px-4 py-8 sm:py-12 flex flex-col items-center">
        {/* Top Floating Share Button */}
        <div className="w-full flex justify-end mb-2">
          <button
            onClick={handleShare}
            aria-label="Share DigiFormation Linktree"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-medium text-white/80 hover:text-white transition-all backdrop-blur-md shadow-sm active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-white/60" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>

        {/* Profile Header */}
        <header className="flex flex-col items-center text-center w-full mb-8">
          {/* 3D Glass Emblem Container for Official Logo */}
          <div className="relative mb-5 group">
            {/* Soft Ambient Radial Pulse */}
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-sky-500/20 via-white/10 to-indigo-500/20 blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[2px] bg-gradient-to-b from-white/30 via-white/10 to-transparent shadow-[0_12px_32px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.4)]">
              <div className="w-full h-full rounded-full bg-[#0D1117] flex items-center justify-center overflow-hidden p-3 border border-white/10">
                <img
                  src={logoOfficial}
                  alt="DigiFormation LTD Official Logo"
                  className="w-full h-full object-contain filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]"
                  width={112}
                  height={112}
                  loading="eager"
                />
              </div>
            </div>

            {/* Official Verification Check Badge */}
            <div
              title="Verified UK Registered Entity"
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#0F172A] p-0.5 border border-sky-400/50 shadow-[0_2px_8px_rgba(0,0,0,0.8)] flex items-center justify-center"
            >
              <CheckCircle2 className="w-5 h-5 text-sky-400 fill-sky-400/20" />
            </div>
          </div>

          {/* Brand Name */}
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2 mb-1.5">
            <span>{LINKTREE_PROFILE.name}</span>
          </h1>

          {/* Official Slogan */}
          <p className="text-sm sm:text-base font-medium text-slate-300 tracking-wide mb-3">
            {LINKTREE_PROFILE.slogan}
          </p>

          {/* Official Verification Pill */}
          <a
            href={LINKTREE_PROFILE.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-700/80 hover:border-amber-400/50 text-[11px] sm:text-xs font-medium text-slate-300 hover:text-white transition-all shadow-inner group"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
            <span>UK Company #{LINKTREE_PROFILE.registrationNumber}</span>
            <span className="text-slate-500">•</span>
            <span className="text-amber-300/90 group-hover:underline">Verify on GOV.UK</span>
          </a>
        </header>

        {/* Links Stack */}
        <section className="w-full space-y-3.5 mb-10" aria-label="Official Links">
          {LINKTREE_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target={item.url.startsWith("mailto:") ? undefined : "_blank"}
              rel={item.url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className={`group relative flex items-center justify-between p-3.5 sm:p-4 rounded-2xl transition-all duration-200 border backdrop-blur-xl ${
                item.highlight
                  ? "bg-gradient-to-r from-[#18202F] via-[#111724] to-[#0D121B] border-sky-500/30 hover:border-sky-400/60 shadow-[0_6px_24px_-4px_rgba(14,165,233,0.18),inset_0_1px_1px_rgba(255,255,255,0.18)]"
                  : "bg-gradient-to-r from-[#12161F]/90 via-[#0E1118]/85 to-[#0A0D14]/90 border-white/10 hover:border-white/25 shadow-[0_6px_20px_-4px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.08)]"
              } hover:scale-[1.015] active:scale-[0.985]`}
            >
              {/* Subtle metallic top highlight inside card */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent rounded-t-2xl pointer-events-none" />

              {/* Left Side: 3D Platform Icon + Labels */}
              <div className="flex items-center gap-3.5 min-w-0 pr-2">
                <PlatformIcon3D icon={item.icon} size={48} />
                <div className="flex flex-col min-w-0 text-left">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm sm:text-[15px] font-semibold text-white tracking-tight group-hover:text-sky-200 transition-colors">
                      {item.title}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-white/10 text-slate-300 border border-white/10 tracking-wider">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors truncate">
                    {item.subtitle}
                  </span>
                </div>
              </div>

              {/* Right Side: Arrow Action */}
              <div className="shrink-0 w-8 h-8 rounded-full bg-white/[0.04] group-hover:bg-white/[0.12] border border-white/5 group-hover:border-white/20 flex items-center justify-center text-slate-400 group-hover:text-white transition-all duration-200">
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </div>
            </a>
          ))}
        </section>

        {/* Bottom Corporate Footnote */}
        <footer className="w-full text-center flex flex-col items-center gap-3 pt-6 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Building2 className="w-3.5 h-3.5 text-slate-500" />
            <span>{LINKTREE_PROFILE.address}</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <Link
              to="/"
              className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 hover:underline"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>Main Website</span>
            </Link>
            <span className="text-slate-600">•</span>
            <a
              href={`mailto:${LINKTREE_PROFILE.supportEmail}`}
              className="text-slate-400 hover:text-white transition-colors hover:underline"
            >
              {LINKTREE_PROFILE.supportEmail}
            </a>
          </div>

          <p className="text-[11px] text-slate-500 mt-2">
            © {new Date().getFullYear()} DigiFormation LTD. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
