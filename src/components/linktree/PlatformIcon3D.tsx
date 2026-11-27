import React from "react";
import type { LinktreeItem } from "@/config/linktree";

interface PlatformIcon3DProps {
  icon: LinktreeItem["icon"];
  size?: number; // Container size in px, defaults to 48
  className?: string;
}

export const PlatformIcon3D: React.FC<PlatformIcon3DProps> = ({
  icon,
  size = 48,
  className = "",
}) => {
  // Common 3D container styling variables:
  // Each icon container gets a multi-layer 3D effect:
  // 1. Outer bevel border (subtle top highlight, bottom dark border)
  // 2. Soft inner specular highlight across upper half
  // 3. Layered drop shadow giving physical depth
  // 4. Authentic platform color tones balanced for luxury dark aesthetic

  const renderBadgeContent = () => {
    switch (icon) {
      case "website":
        return {
          bg: "bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#020617]",
          glow: "group-hover:shadow-[0_0_24px_rgba(56,189,248,0.35)]",
          border: "border-sky-500/30",
          innerGlow: "from-sky-400/20 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px] text-sky-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          ),
        };

      case "whatsapp":
        return {
          bg: "bg-gradient-to-br from-[#128C7E] via-[#25D366] to-[#075E54]",
          glow: "group-hover:shadow-[0_0_24px_rgba(37,211,102,0.4)]",
          border: "border-emerald-400/40",
          innerGlow: "from-white/35 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[23px] h-[23px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              <path d="M17.472 14.382c-.301-.15-1.782-.879-2.058-.98-.277-.1-.478-.15-.68.15-.201.3-.78 0.98-.956 1.18-.175.201-.351.226-.652.075-.301-.15-1.272-.469-2.424-1.496-.895-.799-1.5-1.786-1.676-2.087-.175-.3-.019-.463.132-.612.136-.134.301-.35.452-.526.15-.175.2-.3.301-.5.101-.201.05-.376-.025-.526-.075-.15-.68-1.64-0.932-2.247-.245-.591-.494-.51-.68-.52-.176-.01-.377-.01-.578-.01-.201 0-.527.075-.803.376s-1.054 1.03-1.054 2.511 1.079 2.912 1.23 3.113c.15.2 2.124 3.244 5.147 4.551.719.31 1.28.496 1.718.636.722.23 1.378.198 1.898.12.58-.088 1.782-.728 2.033-1.431.251-.703.251-1.306.176-1.432-.076-.126-.277-.201-.578-.351zM12.042 2C6.518 2 2.03 6.486 2.03 12.008c0 1.862.515 3.606 1.411 5.109L2 22l5.034-1.391a9.96 9.96 0 0 0 5.008 1.399h.004c5.523 0 10.012-4.486 10.012-10.008C22.058 6.486 17.568 2 12.042 2zm.003 18.257h-.003a8.27 8.27 0 0 1-4.218-1.157l-.302-.18-3.136.868.878-3.045-.198-.314a8.27 8.27 0 0 1-1.267-4.421c0-4.57 3.72-8.288 8.293-8.288 2.215 0 4.298.863 5.864 2.43 1.567 1.567 2.43 3.65 2.428 5.866 0 4.57-3.72 8.288-8.293 8.288z" />
            </svg>
          ),
        };

      case "facebook":
        return {
          bg: "bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#172554]",
          glow: "group-hover:shadow-[0_0_24px_rgba(37,99,235,0.4)]",
          border: "border-blue-400/40",
          innerGlow: "from-white/35 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[23px] h-[23px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          ),
        };

      case "instagram":
        return {
          bg: "bg-gradient-to-tr from-[#FF543E] via-[#E1306C] via-[#C13584] to-[#833AB4]",
          glow: "group-hover:shadow-[0_0_24px_rgba(225,48,108,0.45)]",
          border: "border-pink-300/45",
          innerGlow: "from-white/40 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[22px] h-[22px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          ),
        };

      case "youtube":
        return {
          bg: "bg-gradient-to-br from-[#EF4444] via-[#DC2626] to-[#7F1D1D]",
          glow: "group-hover:shadow-[0_0_24px_rgba(239,68,68,0.4)]",
          border: "border-red-400/40",
          innerGlow: "from-white/35 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[23px] h-[23px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          ),
        };

      case "linkedin":
        return {
          bg: "bg-gradient-to-br from-[#0A66C2] via-[#0284C7] to-[#082F49]",
          glow: "group-hover:shadow-[0_0_24px_rgba(10,102,194,0.4)]",
          border: "border-cyan-400/40",
          innerGlow: "from-white/35 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[22px] h-[22px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          ),
        };

      case "threads":
        return {
          bg: "bg-gradient-to-br from-[#27272A] via-[#18181B] to-[#09090B]",
          glow: "group-hover:shadow-[0_0_24px_rgba(255,255,255,0.25)]",
          border: "border-zinc-400/35",
          innerGlow: "from-white/25 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[22px] h-[22px] text-zinc-100 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              <path d="M12.186 24C5.454 24 0 18.618 0 12.015 0 5.424 5.442 0 12.186 0c6.643 0 11.993 5.268 11.993 11.905 0 .61-.051 1.22-.152 1.821h-4.33a8.032 8.032 0 0 0-.253-1.821c0-4.418-3.364-7.853-7.258-7.853-4.053 0-7.342 3.49-7.342 7.963 0 4.474 3.289 7.963 7.342 7.963 2.502 0 4.743-1.328 5.867-3.468l3.69 2.122C19.467 21.849 16.038 24 12.186 24zm-.008-16.143c-2.316 0-4.195 1.879-4.195 4.195 0 2.316 1.879 4.195 4.195 4.195 2.316 0 4.195-1.879 4.195-4.195 0-2.316-1.879-4.195-4.195-4.195z" />
            </svg>
          ),
        };

      case "x":
        return {
          bg: "bg-gradient-to-br from-[#18181B] via-[#09090B] to-[#000000]",
          glow: "group-hover:shadow-[0_0_24px_rgba(255,255,255,0.25)]",
          border: "border-white/30",
          innerGlow: "from-white/30 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[21px] h-[21px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          ),
        };

      case "pinterest":
        return {
          bg: "bg-gradient-to-br from-[#E60023] via-[#BE001B] to-[#800010]",
          glow: "group-hover:shadow-[0_0_24px_rgba(230,0,35,0.4)]",
          border: "border-rose-400/40",
          innerGlow: "from-white/35 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[23px] h-[23px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
            </svg>
          ),
        };

      case "github":
        return {
          bg: "bg-gradient-to-br from-[#334155] via-[#1E293B] to-[#0F172A]",
          glow: "group-hover:shadow-[0_0_24px_rgba(255,255,255,0.3)]",
          border: "border-slate-400/35",
          innerGlow: "from-white/25 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[23px] h-[23px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          ),
        };

      case "companies-house":
        return {
          bg: "bg-gradient-to-br from-[#1E3A8A] via-[#1E293B] to-[#0F172A]",
          glow: "group-hover:shadow-[0_0_24px_rgba(250,204,21,0.35)]",
          border: "border-amber-400/40",
          innerGlow: "from-amber-300/30 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-[23px] h-[23px] text-amber-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              {/* Official UK St Edward's Crown Stylized Silhouette */}
              <path d="M12 2l1.6 3.2L16 4l-1 4.5 4-1.5-2 6H7l-2-6 4 1.5L8 4l2.4 1.2L12 2zM5 18h14v2H5v-2zm1 3h12v1H6v-1z" />
              <circle cx="12" cy="1.5" r="1" fill="#FDE047" />
              <circle cx="7" cy="3.5" r="0.8" fill="#FDE047" />
              <circle cx="17" cy="3.5" r="0.8" fill="#FDE047" />
            </svg>
          ),
        };

      case "email":
        return {
          bg: "bg-gradient-to-br from-[#38BDF8] via-[#0284C7] to-[#0369A1]",
          glow: "group-hover:shadow-[0_0_24px_rgba(56,189,248,0.4)]",
          border: "border-sky-300/40",
          innerGlow: "from-white/35 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          ),
        };

      case "digibizos":
      default:
        return {
          bg: "bg-gradient-to-br from-[#8B5CF6] via-[#6366F1] to-[#312E81]",
          glow: "group-hover:shadow-[0_0_24px_rgba(139,92,246,0.4)]",
          border: "border-purple-400/40",
          innerGlow: "from-white/35 via-transparent to-transparent",
          svg: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[22px] h-[22px] text-purple-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              <path d="M12 2a4 4 0 0 0-4 4v6a4 4 0 0 0 8 0V6a4 4 0 0 0-4-4z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
          ),
        };
    }
  };

  const { bg, glow, border, innerGlow, svg } = renderBadgeContent();

  return (
    <div
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`relative shrink-0 rounded-2xl p-[1px] transition-all duration-300 ease-out group-hover:scale-105 ${glow} ${className}`}
    >
      {/* 3D Chamfered Outer Border with specular rim highlight */}
      <div
        className={`w-full h-full rounded-2xl border ${border} ${bg} flex items-center justify-center relative overflow-hidden shadow-[0_6px_16px_-2px_rgba(0,0,0,0.7),inset_0_1px_1.5px_rgba(255,255,255,0.4),inset_0_-2px_4px_rgba(0,0,0,0.5)]`}
      >
        {/* Specular Curved Sheen Reflection (Top-Left 3D Lighting) */}
        <div
          className={`absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b ${innerGlow} pointer-events-none rounded-t-2xl opacity-90`}
        />

        {/* Subtle diagonal glossy slice */}
        <div className="absolute -top-6 -right-6 w-12 h-12 bg-white/10 rounded-full blur-[2px] pointer-events-none" />

        {/* Centered Brand SVG Asset */}
        <div className="relative z-10 flex items-center justify-center">
          {svg}
        </div>
      </div>
    </div>
  );
};
