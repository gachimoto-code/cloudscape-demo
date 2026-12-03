export interface ServiceItem {
  id: string;
  name: string;
  type: string;
  status: "稼働中" | "停止中" | "デプロイ中";
  region: string;
  requests: number;
  updated: string;
}

export const services: ServiceItem[] = [
  { id: "svc-001", name: "bus-mcp-server", type: "Cloud Run", status: "稼働中", region: "asia-northeast1", requests: 12840, updated: "2026-12-03 19:17" },
  { id: "svc-002", name: "kuma-bus-web", type: "Cloudflare Workers", status: "稼働中", region: "global", requests: 32011, updated: "2026-12-03 13:59" },
  { id: "svc-003", name: "guri-tokka", type: "Cloudflare Workers", status: "稼働中", region: "global", requests: 845, updated: "2026-11-28 21:03" },
  { id: "svc-004", name: "data-update-job", type: "Cloud Run Jobs", status: "稼働中", region: "asia-northeast1", requests: 30, updated: "2026-12-03 05:00" },
  { id: "svc-005", name: "gemini-budget-stop", type: "Cloud Functions", status: "稼働中", region: "asia-northeast1", requests: 2, updated: "2026-12-02 15:40" },
  { id: "svc-006", name: "kuma-bus-admin", type: "Cloud Run", status: "稼働中", region: "asia-northeast1", requests: 96, updated: "2026-12-03 17:23" },
  { id: "svc-007", name: "legacy-signage", type: "Cloud Run", status: "停止中", region: "asia-northeast1", requests: 0, updated: "2026-10-11 09:12" },
  { id: "svc-008", name: "ir-watch-cron", type: "Cloud Scheduler", status: "デプロイ中", region: "asia-northeast1", requests: 44, updated: "2026-12-03 21:30" },
];

export const weeklyTraffic = [
  { x: new Date(2026, 11, 27), y: 18200 },
  { x: new Date(2026, 11, 28), y: 21450 },
  { x: new Date(2026, 11, 29), y: 19870 },
  { x: new Date(2026, 11, 30), y: 24120 },
  { x: new Date(2026, 11, 1), y: 28930 },
  { x: new Date(2026, 11, 2), y: 31480 },
  { x: new Date(2026, 11, 3), y: 35210 },
];
