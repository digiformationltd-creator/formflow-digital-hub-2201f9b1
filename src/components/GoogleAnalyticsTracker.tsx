import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackEvent, trackPageView } from "@/lib/analytics";
import { CONSENT_EVENT, initializeAnalytics } from '@/lib/analytics-consent';

/**
 * Automatically captures client-side route transitions in React Router
 * and dispatches accurate page_view and contact conversion events to GA4.
 */
const GoogleAnalyticsTracker = () => {
  const location = useLocation();
  useEffect(() => {
    const send = () => { initializeAnalytics(); trackPageView(location.pathname); };
    const timer = setTimeout(send, 120);
    window.addEventListener(CONSENT_EVENT, send);
    return () => { clearTimeout(timer); window.removeEventListener(CONSENT_EVENT, send); };
  }, [location.pathname, location.key]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = (link.getAttribute("href") || "").trim().toLowerCase();
      const pagePath = window.location.pathname;
      if (href.startsWith("mailto:")) {
        trackEvent("email_click", { method: "email", page_path: pagePath });
      } else if (href.startsWith("tel:")) {
        trackEvent("phone_click", { method: "phone", page_path: pagePath });
      } else if (href.includes("wa.me/") || href.includes("api.whatsapp.com/")) {
        trackEvent("whatsapp_click", { method: "whatsapp", page_path: pagePath });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
};

export default GoogleAnalyticsTracker;
