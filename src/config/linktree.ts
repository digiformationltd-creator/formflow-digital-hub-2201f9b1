/**
 * Central Linktree Configuration for DigiFormation LTD
 * 
 * Edit URLs and metadata here without changing the public page or printed QR code.
 * Permanent Public URL: https://www.digiformation.co.uk/linktree
 */

export interface LinktreeItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  icon: 
    | "website"
    | "whatsapp"
    | "facebook"
    | "instagram"
    | "youtube"
    | "linkedin"
    | "threads"
    | "x"
    | "pinterest"
    | "github"
    | "companies-house"
    | "email"
    | "digibizos";
  badge?: string;
  isExternal?: boolean;
  highlight?: boolean;
}

export interface LinktreeProfile {
  name: string;
  slogan: string;
  bio: string;
  registrationNumber: string;
  registrationUrl: string;
  address: string;
  officialDomain: string;
  supportPhone: string;
  supportEmail: string;
}

export const LINKTREE_PROFILE: LinktreeProfile = {
  name: "DigiFormation LTD",
  slogan: "From Business Setup to Success",
  bio: "Empowering global entrepreneurs with comprehensive UK & USA company formation, international business banking setups, corporate compliance, bespoke websites, and intelligent business software. Founded by Muhammad Haroon.",
  registrationNumber: "16994903",
  registrationUrl: "https://find-and-update.company-information.service.gov.uk/company/16994903",
  address: "71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, UK",
  officialDomain: "https://www.digiformation.co.uk",
  supportPhone: "+92 316 4467464",
  supportEmail: "info@digiformation.co.uk",
};

export const LINKTREE_LINKS: LinktreeItem[] = [
  {
    id: "website",
    title: "Official Website",
    subtitle: "Company Formation, Banking & Compliance Hub",
    url: "https://www.digiformation.co.uk/",
    icon: "website",
    badge: "Official",
    highlight: true,
  },
  {
    id: "whatsapp",
    title: "WhatsApp Direct Advisory",
    subtitle: "+92 316 4467464 • Instant Expert Support",
    url: "https://wa.me/923164467464",
    icon: "whatsapp",
    badge: "Fastest Reply",
    highlight: true,
  },
  {
    id: "facebook",
    title: "Facebook",
    subtitle: "DigiFormation Official Community & News",
    url: "https://www.facebook.com/share/19qzynT67v/",
    icon: "facebook",
  },
  {
    id: "instagram",
    title: "Instagram",
    subtitle: "@digiformationltd • Guides & Business Insights",
    url: "https://www.instagram.com/digiformationltd?igsh=ejBoMmFsOXFpMmdw",
    icon: "instagram",
  },
  {
    id: "youtube",
    title: "YouTube Channel",
    subtitle: "@digiformationltd • Tutorials & Video Briefings",
    url: "https://www.youtube.com/@digiformationltd",
    icon: "youtube",
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    subtitle: "Muhammad Haroon • Founder & Director",
    url: "https://www.linkedin.com/in/muhammad-haroon-9a9945366",
    icon: "linkedin",
  },
  {
    id: "threads",
    title: "Threads",
    subtitle: "@digiformationltd • Daily Business Updates",
    url: "https://www.threads.com/@digiformationltd",
    icon: "threads",
  },
  {
    id: "x",
    title: "X (formerly Twitter)",
    subtitle: "@Digiformation00 • Official Announcements",
    url: "https://x.com/Digiformation00",
    icon: "x",
  },
  {
    id: "pinterest",
    title: "Pinterest",
    subtitle: "Corporate Structure & Formation Infographics",
    url: "https://pin.it/27w3dT5lp",
    icon: "pinterest",
  },
  {
    id: "github",
    title: "GitHub Repository",
    subtitle: "digiformationltd-creator • Open-Source Automation",
    url: "https://github.com/digiformationltd-creator/DIGI-LEAD-HUNTER",
    icon: "github",
    badge: "Open Source",
  },
  {
    id: "companies-house",
    title: "Companies House Verification",
    subtitle: "Verify Our UK Registered Entity (#16994903)",
    url: "https://find-and-update.company-information.service.gov.uk/company/16994903",
    icon: "companies-house",
    badge: "Gov.uk Verified",
  },
  {
    id: "email",
    title: "Official Email Inquiries",
    subtitle: "info@digiformation.co.uk",
    url: "mailto:info@digiformation.co.uk",
    icon: "email",
  },
  {
    id: "digibizos",
    title: "Digi Biz OS",
    subtitle: "Voice-Controlled Business Operating System",
    url: "https://digibizos.co.uk",
    icon: "digibizos",
    badge: "SaaS Ecosystem",
  },
];
