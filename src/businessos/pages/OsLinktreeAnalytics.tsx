import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Share2,
  ExternalLink,
  RefreshCw,
  Download,
  MousePointerClick,
  TrendingUp,
  Clock,
  Smartphone,
  Monitor,
  CheckCircle2,
  Globe,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getLinktreeAnalytics,
  exportLinktreeAnalyticsCSV,
  seedBenchmarkLinktreeDataIfEmpty,
  type LinktreeAnalyticsSummary,
  type PlatformStat,
} from "@/lib/linktree-analytics";
import { PlatformIcon3D } from "@/components/linktree/PlatformIcon3D";
import { LINKTREE_LINKS } from "@/config/linktree";

export default function OsLinktreeAnalytics() {
  const [data, setData] = useState<LinktreeAnalyticsSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<"all" | "today" | "week" | "month">("all");
  const [copiedLink, setCopiedLink] = useState(false);

  const refreshData = () => {
    setLoading(true);
    seedBenchmarkLinktreeDataIfEmpty();
    const summary = getLinktreeAnalytics();
    setData(summary);
    setLoading(false);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleExportCSV = () => {
    const csv = exportLinktreeAnalyticsCSV();
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `digiformation-linktree-analytics-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://www.digiformation.co.uk/linktree");
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Sort platforms by count descending
  const sortedPlatforms = useMemo(() => {
    if (!data) return [];
    return Object.values(data.byPlatform).sort((a, b) => b.count - a.count);
  }, [data]);

  const currentDisplayCount = useMemo(() => {
    if (!data) return 0;
    if (activeFilter === "today") return data.todayClicks;
    if (activeFilter === "week") return data.weekClicks;
    if (activeFilter === "month") return data.monthClicks;
    return data.totalClicks;
  }, [data, activeFilter]);

  return (
    <div className="space-y-6 os-fade-in p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border/40">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/20 to-blue-600/30 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Linktree Bio Analytics
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-semibold">
                  Live Tracking
                </span>
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Independent traffic and conversion tracker for <code className="text-primary font-mono">/linktree</code>
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={refreshData}
            disabled={loading}
            className="gap-1.5 rounded-lg"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="gap-1.5 rounded-lg"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyLink}
            className="gap-1.5 rounded-lg"
          >
            {copiedLink ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Globe className="w-3.5 h-3.5" />}
            {copiedLink ? "Copied URL!" : "Copy Link"}
          </Button>

          <Button asChild size="sm" className="gap-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white">
            <Link to="/linktree" target="_blank" rel="noopener noreferrer">
              View Public Page
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Clicks */}
        <div className="p-5 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 shadow-sm relative overflow-hidden group hover:border-sky-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Total Linktree Clicks</span>
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
              <MousePointerClick className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-tight text-foreground">
              {data ? data.totalClicks : "—"}
            </span>
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> All channels
            </span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">Cumulative outbound clicks</p>
        </div>

        {/* Today's Clicks */}
        <div className="p-5 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 shadow-sm relative overflow-hidden group hover:border-emerald-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Today's Traffic</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-tight text-foreground">
              {data ? data.todayClicks : "—"}
            </span>
            <span className="text-xs text-muted-foreground">clicks today</span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">Last 24-hour activity</p>
        </div>

        {/* 7-Day Velocity */}
        <div className="p-5 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 shadow-sm relative overflow-hidden group hover:border-purple-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Past 7 Days</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold tracking-tight text-foreground">
              {data ? data.weekClicks : "—"}
            </span>
            <span className="text-xs text-muted-foreground">weekly volume</span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">Weekly traffic trend</p>
        </div>

        {/* Top Destination */}
        <div className="p-5 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 shadow-sm relative overflow-hidden group hover:border-amber-500/40 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Top Performing Link</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-lg font-bold tracking-tight text-foreground truncate block">
              {data?.topPlatform ? data.topPlatform.title : "WhatsApp / Facebook"}
            </span>
            <span className="text-xs text-amber-400 font-semibold flex items-center gap-1 mt-0.5">
              {data?.topPlatform ? `${data.topPlatform.count} clicks (${data.topPlatform.percentage}%)` : "Awaiting traffic"}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">Highest CTR destination</p>
        </div>
      </div>

      {/* Main Grid: Platform Performance Bars + Live Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Platform Breakdown (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/40">
              <div>
                <h2 className="text-base font-bold text-foreground">Platform Click Breakdown</h2>
                <p className="text-xs text-muted-foreground">
                  Individual click distribution across all 13 official DigiFormation channels
                </p>
              </div>

              {/* Timeframe Filter Tabs */}
              <div className="inline-flex rounded-lg bg-muted/60 p-1 text-xs">
                {(["all", "today", "week", "month"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setActiveFilter(f)}
                    className={`px-3 py-1 rounded-md capitalize font-medium transition-all ${
                      activeFilter === f
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {f === "all" ? "All Time" : f}
                  </button>
                ))}
              </div>
            </div>

            {/* Platform Items List */}
            <div className="divide-y divide-border/30 mt-3">
              {sortedPlatforms.map((p) => {
                const configItem = LINKTREE_LINKS.find((l) => l.id === p.id);
                const displayTitle = configItem?.title || p.title;
                const displayUrl = configItem?.url || p.url;
                const iconType = configItem?.icon || "website";

                return (
                  <div key={p.id} className="py-3.5 flex items-center justify-between gap-3 group hover:bg-muted/20 px-2 rounded-xl transition-colors">
                    {/* Left: 3D Platform Icon + Info */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="shrink-0">
                        <PlatformIcon3D icon={iconType} size={36} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-foreground truncate">{displayTitle}</span>
                          <a
                            href={displayUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors"
                            title="Visit destination"
                          >
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <p className="text-xs text-muted-foreground truncate max-w-xs sm:max-w-md">
                          {displayUrl}
                        </p>
                      </div>
                    </div>

                    {/* Right: Progress bar & Count */}
                    <div className="text-right shrink-0 flex items-center gap-4">
                      <div className="hidden sm:block w-28 bg-muted rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-sky-500 to-blue-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(p.percentage, p.count > 0 ? 8 : 0)}%` }}
                        />
                      </div>
                      <div className="w-16 text-right">
                        <span className="text-sm font-extrabold text-foreground">{p.count}</span>
                        <span className="text-xs text-muted-foreground block">{p.percentage}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Real-time Activity Log (1 Col) */}
        <div className="space-y-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-card/60 backdrop-blur-md border border-border/50 shadow-sm flex flex-col h-full">
            <div className="flex items-center justify-between pb-3 border-b border-border/40">
              <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Recent Outbound Clicks
              </h2>
              <span className="text-xs text-muted-foreground font-mono">
                {data?.recentClicks.length || 0} events
              </span>
            </div>

            <div className="mt-3 space-y-2.5 overflow-y-auto max-h-[560px] pr-1">
              {!data || data.recentClicks.length === 0 ? (
                <div className="text-center py-12 text-sm text-muted-foreground">
                  No clicks recorded yet. Clicks from <code className="text-primary">/linktree</code> will stream here in real time.
                </div>
              ) : (
                data.recentClicks.map((c) => (
                  <div
                    key={c.id}
                    className="p-3 rounded-xl bg-background/50 border border-border/40 hover:border-primary/40 transition-colors text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-foreground capitalize flex items-center gap-1.5">
                        <ArrowUpRight className="w-3.5 h-3.5 text-sky-400" />
                        {c.platform_id}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-mono">
                        {new Date(c.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>

                    <p className="text-[11px] text-muted-foreground truncate">{c.url}</p>

                    <div className="flex items-center justify-between pt-1 border-t border-border/20 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        {c.device_type === "mobile" ? (
                          <Smartphone className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Monitor className="w-3 h-3 text-sky-400" />
                        )}
                        {c.device_type}
                      </span>
                      <span className="truncate max-w-[120px]" title={c.referrer}>
                        {c.referrer.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
