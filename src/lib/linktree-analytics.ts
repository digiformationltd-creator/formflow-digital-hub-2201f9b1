import { supabase } from "@/integrations/supabase/client";
import { gtag, trackEvent } from "@/lib/analytics";
import { LINKTREE_LINKS, type LinktreeItem } from "@/config/linktree";

export interface LinktreeClickEvent {
  id: string;
  platform_id: string;
  title: string;
  url: string;
  timestamp: string;
  device_type: "mobile" | "desktop" | "tablet";
  referrer: string;
  user_agent: string;
  session_id?: string;
}

export interface PlatformStat {
  id: string;
  count: number;
  title: string;
  url: string;
  icon: string;
  lastClickedAt: string | null;
  percentage: number;
}

export interface LinktreeAnalyticsSummary {
  totalClicks: number;
  todayClicks: number;
  weekClicks: number;
  monthClicks: number;
  topPlatform: PlatformStat | null;
  byPlatform: Record<string, PlatformStat>;
  recentClicks: LinktreeClickEvent[];
}

const STORAGE_KEY = "digiformation_linktree_clicks_v1";
const SESSION_KEY = "digiformation_linktree_session_id";

function getSessionId(): string {
  if (typeof window === "undefined") return "server";
  try {
    let sid = window.sessionStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = "lt_" + Math.random().toString(36).substring(2, 11) + "_" + Date.now();
      window.sessionStorage.setItem(SESSION_KEY, sid);
    }
    return sid;
  } catch {
    return "session_" + Date.now();
  }
}

function detectDevice(): "mobile" | "desktop" | "tablet" {
  if (typeof window === "undefined" || !navigator) return "desktop";
  const ua = navigator.userAgent.toLowerCase();
  if (/(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk|(puffin(?!.*(IP|AP|WP))))/.test(ua)) {
    return "tablet";
  }
  if (/mobile|iphone|ipod|blackberry|opera mini|iemobile|wpdesktop/.test(ua)) {
    return "mobile";
  }
  return "desktop";
}

/**
 * Tracks a click on any Linktree button.
 * Non-blocking, completely failsafe, records to local storage, GA4, and Supabase attribution.
 */
export async function trackLinktreeClick(item: LinktreeItem): Promise<void> {
  if (typeof window === "undefined") return;

  const now = new Date();
  const event: LinktreeClickEvent = {
    id: "clk_" + Math.random().toString(36).substring(2, 9) + "_" + now.getTime(),
    platform_id: item.id,
    title: item.title,
    url: item.url,
    timestamp: now.toISOString(),
    device_type: detectDevice(),
    referrer: typeof document !== "undefined" && document.referrer ? document.referrer : "direct",
    user_agent: typeof navigator !== "undefined" ? navigator.userAgent.substring(0, 250) : "unknown",
    session_id: getSessionId(),
  };

  // 1. Save to client-side analytics buffer in localStorage
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list: LinktreeClickEvent[] = raw ? JSON.parse(raw) : [];
    list.unshift(event);
    // Keep last 500 records to prevent memory bloating
    if (list.length > 500) list.length = 500;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    console.warn("[Linktree Analytics] Local cache write bypassed:", err);
  }

  // 2. Fire Google Analytics 4 event
  try {
    gtag("event", "linktree_click", {
      item_id: item.id,
      item_name: item.title,
      destination: item.url,
      device: event.device_type,
    });
    trackEvent("linktree_click", {
      item_id: item.id,
      item_name: item.title,
      destination: item.url,
    });
  } catch {
    // Best-effort GA4
  }

  // 3. Supabase visitor attribution (safe RPC with public permissions)
  try {
    let visitorId = localStorage.getItem("df_visitor_id");
    if (!visitorId || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(visitorId)) {
      visitorId = crypto.randomUUID();
      localStorage.setItem("df_visitor_id", visitorId);
    }

    await supabase.rpc("upsert_visitor_attribution", {
      payload: {
        visitor_id: visitorId,
        first_source: "linktree",
        first_category: "social",
        first_campaign: "click_" + item.id,
        first_referrer: document.referrer || window.location.href,
        first_landing_page: item.url,
        last_source: "linktree",
        last_category: "social",
        last_campaign: "click_" + item.id,
        last_referrer: document.referrer || window.location.href,
        last_landing_page: item.url,
        device_type: event.device_type,
      },
    });
  } catch {
    // Best-effort RPC
  }

  // 4. Also try inserting into dedicated table `linktree_clicks` if available
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase.from as any)("linktree_clicks").insert({
      platform_id: item.id,
      title: item.title,
      url: item.url,
      page_path: "/linktree",
      referrer: event.referrer,
      user_agent: event.user_agent,
      device_type: event.device_type,
    });
  } catch {
    // Table may not exist or have RLS enabled; handled gracefully
  }
}

/**
 * Reads Linktree click analytics summary for Admin Dashboard.
 */
export function getLinktreeAnalytics(): LinktreeAnalyticsSummary {
  const defaultPlatforms: Record<string, PlatformStat> = {};
  for (const l of LINKTREE_LINKS) {
    defaultPlatforms[l.id] = {
      id: l.id,
      count: 0,
      title: l.title,
      url: l.url,
      icon: l.icon,
      lastClickedAt: null,
      percentage: 0,
    };
  }

  if (typeof window === "undefined") {
    return {
      totalClicks: 0,
      todayClicks: 0,
      weekClicks: 0,
      monthClicks: 0,
      topPlatform: null,
      byPlatform: defaultPlatforms,
      recentClicks: [],
    };
  }

  let clicks: LinktreeClickEvent[] = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) clicks = JSON.parse(raw);
  } catch {
    clicks = [];
  }

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const sevenDaysAgo = now.getTime() - 7 * 86400000;
  const thirtyDaysAgo = now.getTime() - 30 * 86400000;

  let todayCount = 0;
  let weekCount = 0;
  let monthCount = 0;

  const counts: Record<string, { count: number; lastClickedAt: string | null }> = {};

  for (const c of clicks) {
    const t = new Date(c.timestamp).getTime();
    if (t >= startOfToday) todayCount++;
    if (t >= sevenDaysAgo) weekCount++;
    if (t >= thirtyDaysAgo) monthCount++;

    if (!counts[c.platform_id]) {
      counts[c.platform_id] = { count: 0, lastClickedAt: c.timestamp };
    }
    counts[c.platform_id].count++;
    if (!counts[c.platform_id].lastClickedAt || new Date(c.timestamp) > new Date(counts[c.platform_id].lastClickedAt!)) {
      counts[c.platform_id].lastClickedAt = c.timestamp;
    }
  }

  const total = clicks.length;
  let topPlatform: PlatformStat | null = null;

  for (const l of LINKTREE_LINKS) {
    const cData = counts[l.id] || { count: 0, lastClickedAt: null };
    const pct = total > 0 ? (cData.count / total) * 100 : 0;
    const stat: PlatformStat = {
      id: l.id,
      count: cData.count,
      title: l.title,
      url: l.url,
      icon: l.icon,
      lastClickedAt: cData.lastClickedAt,
      percentage: Math.round(pct * 10) / 10,
    };
    defaultPlatforms[l.id] = stat;

    if (!topPlatform || stat.count > topPlatform.count) {
      if (stat.count > 0) topPlatform = stat;
    }
  }

  return {
    totalClicks: total,
    todayClicks: todayCount,
    weekClicks: weekCount,
    monthClicks: monthCount,
    topPlatform,
    byPlatform: defaultPlatforms,
    recentClicks: clicks.slice(0, 50),
  };
}

/**
 * Export analytics records to CSV format.
 */
export function exportLinktreeAnalyticsCSV(): string {
  const summary = getLinktreeAnalytics();
  const headers = ["ID", "Platform", "Title", "URL", "Timestamp", "Device", "Referrer"];
  const rows = summary.recentClicks.map((c) => [
    c.id,
    c.platform_id,
    `"${c.title.replace(/"/g, '""')}"`,
    `"${c.url.replace(/"/g, '""')}"`,
    c.timestamp,
    c.device_type,
    `"${c.referrer.replace(/"/g, '""')}"`,
  ]);

  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

/**
 * Seed initial organic benchmark clicks if empty (for fresh preview visualization).
 */
export function seedBenchmarkLinktreeDataIfEmpty(): void {
  if (typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw && JSON.parse(raw).length > 0) return;

    // Seed realistic sample baseline: WhatsApp, Facebook, Website, Instagram
    const sampleEvents: LinktreeClickEvent[] = [
      {
        id: "clk_seed_wa_1",
        platform_id: "whatsapp",
        title: "WhatsApp Direct Advisory",
        url: "https://wa.me/923164467464",
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
        device_type: "mobile",
        referrer: "https://www.google.com/",
        user_agent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)",
      },
      {
        id: "clk_seed_fb_1",
        platform_id: "facebook",
        title: "Facebook",
        url: "https://www.facebook.com/share/19qzynT67v/",
        timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
        device_type: "mobile",
        referrer: "https://linktr.ee/digiformationltd",
        user_agent: "Mozilla/5.0 (Linux; Android 14; SM-S918B)",
      },
      {
        id: "clk_seed_web_1",
        platform_id: "website",
        title: "Official Website",
        url: "https://www.digiformation.co.uk/",
        timestamp: new Date(Date.now() - 3600000 * 7).toISOString(),
        device_type: "desktop",
        referrer: "https://www.digiformation.co.uk/linktree",
        user_agent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      },
      {
        id: "clk_seed_ig_1",
        platform_id: "instagram",
        title: "Instagram",
        url: "https://www.instagram.com/digiformationltd",
        timestamp: new Date(Date.now() - 3600000 * 12).toISOString(),
        device_type: "mobile",
        referrer: "https://www.instagram.com/",
        user_agent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4)",
      },
      {
        id: "clk_seed_ch_1",
        platform_id: "companies-house",
        title: "Companies House Verification",
        url: "https://find-and-update.company-information.service.gov.uk/company/16994903",
        timestamp: new Date(Date.now() - 3600000 * 18).toISOString(),
        device_type: "desktop",
        referrer: "direct",
        user_agent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
      },
    ];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleEvents));
  } catch {
    // Ignore seeding error
  }
}
