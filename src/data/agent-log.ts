import type { AgentLog, EventKind } from "@/utils/agent-log";
import type { Locale } from "@/utils/locale-posts";
import snapshot from "./agent-log.json";

/** Written by `node scripts/agent-log.mjs`; the page says when it was read. */
export const agentLog = snapshot as AgentLog;

type Copy = {
  title: string;
  window: string;
  note: string;
  source: string;
  /** Who acted, and what happened; {{minutes}} is the downtime. */
  events: Record<EventKind, [string, string]>;
  /** Summary labels; each adds up the kinds it lists. */
  totals: [string, EventKind[]][];
};

const REVIEWS: EventKind[] = ["review-pass", "review-fail"];
const GUARDS: EventKind[] = [
  "guard-permission",
  "guard-unfinished",
  "guard-wording",
];

export const agentLogCopy: Record<Locale, Copy> = {
  en: {
    title: "What my agents did",
    window: "24 hours to",
    note: "Read from the logs on my machine. Private repositories and customers are left out.",
    source: "See the filter",
    events: {
      "review-pass": ["reviewer", "passed a pull request"],
      "review-fail": ["reviewer", "sent a pull request back"],
      "guard-permission": ["guard", "stopped a needless request for approval"],
      "guard-unfinished": ["guard", "stopped an agent that left work undone"],
      "guard-wording": ["guard", "sent a reply back for plainer words"],
      "job-failed": ["watchdog", "found a scheduled job failing"],
      "job-recovered": ["watchdog", "saw a job recover after {{minutes}} min"],
    },
    totals: [
      ["reviews", REVIEWS],
      ["sent back", ["review-fail"]],
      ["stopped by a guard", GUARDS],
      ["jobs recovered", ["job-recovered"]],
    ],
  },
  vi: {
    title: "Agent của mình vừa làm gì",
    window: "24 giờ tính đến",
    note: "Đọc từ log trên máy của mình. Repo private và khách hàng không được hiện ở đây.",
    source: "Xem bộ lọc",
    events: {
      "review-pass": ["reviewer", "cho qua một pull request"],
      "review-fail": ["reviewer", "trả lại một pull request"],
      "guard-permission": ["guard", "chặn một lần xin duyệt không cần thiết"],
      "guard-unfinished": ["guard", "chặn một agent bỏ dở việc"],
      "guard-wording": ["guard", "trả lại một câu trả lời khó đọc"],
      "job-failed": ["watchdog", "thấy một job định kỳ bị lỗi"],
      "job-recovered": [
        "watchdog",
        "thấy một job chạy lại sau {{minutes}} phút",
      ],
    },
    totals: [
      ["lượt review", REVIEWS],
      ["bị trả lại", ["review-fail"]],
      ["lần guard chặn", GUARDS],
      ["job chạy lại", ["job-recovered"]],
    ],
  },
};
