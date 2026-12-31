import type { Locale } from "@/utils/locale-posts";

/**
 * Home page copy. A number earns its place when a visitor learns something from
 * it or can open what is behind it.
 */
export type HomeCopy = {
  /** The first thing to press: Zalo in Vietnamese, the Outbound Dept audit in English. */
  contact: string;
  contactUrl: string;
  how: string;
  howUrl: string;
  /** The last pinned card. */
  listUrl: string;
  greeting: string;
  lead: string;
  paragraph: string;
  stackLine: string;
  cv: string;
  email: string;
  heatmapTitle: string;
  contributionsUnit: string;
  heatmapSummary: string;
  heatmapNote: string;
  heatmapWindow: string;
  less: string;
  more: string;
  pinsTitle: string;
  /** {{total}} counts private repositories too; {{public}} is the linked list. */
  mergedPrs: string;
  mergedPrsLink: string;
  workTitle: string;
  findingsTitle: string;
  months: string[];
  cvPage: {
    title: string;
    description: string;
    download: string;
    body: string[];
  };
};

/** HC Labs on Zalo, the same address as on hclabs.co. */
const ZALO = "https://zalo.me/486963102711723289";

/** Marked, so each site can count what this one sends. */
const OUTBOUND_AUDIT =
  "https://outbounddept.com/?utm_source=hiimchinh&utm_medium=referral&utm_campaign=home#request";
const COLLIEDESK =
  "https://colliedesk.com/?utm_source=hiimchinh&utm_medium=referral&utm_campaign=home";

/** The CV the site hands out. Source and conventions live in the job-search folder. */
export const CV_PDF = "/Chinh-Hoang-CV-AI-Backend.pdf";

/** The owner's GitHub profile photo. */
export const PHOTO = "/chinh-hoang.jpg";

export const home: Record<Locale, HomeCopy> = {
  en: {
    contact: "Get a free audit",
    contactUrl: OUTBOUND_AUDIT,
    how: "Try Colliedesk",
    howUrl: COLLIEDESK,
    listUrl: COLLIEDESK,
    greeting: "Hi, I'm Chinh.",
    lead: "You sell B2B software or services and need more sales calls? I find the companies worth calling and write to the right buyer.",
    paragraph:
      "That is Outbound Dept. Start with a free audit: five companies to research and one change to your targeting. I check it before it reaches you.",
    stackLine:
      "I also build Colliedesk, an open-source help desk for small support teams. Hanoi, UTC+7.",
    cv: "View CV",
    email: "Email me",
    heatmapTitle: "2026, day by day",
    contributionsUnit: "GitHub contributions",
    heatmapSummary:
      "{{total}} GitHub contributions from {{from}} to {{to}}, on {{active}} days. Busiest day: {{busiestDate}}, {{busiestCount}} contributions.",
    heatmapNote:
      "This activity comes from my own open-source and private projects, not from Stringee work.",
    heatmapWindow: "Showing the last 6 months",
    less: "Less",
    more: "More",
    pinsTitle: "Posts shipped this year",
    mergedPrs: "{{total}} pull requests merged this year.",
    mergedPrsLink: "See the {{public}} public ones on GitHub",
    workTitle: "Work",
    findingsTitle: "What running AI agents taught me",
    months: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    cvPage: {
      title: "CV",
      description:
        "Chinh Hoang's one-page CV for AI and backend roles, to read or download as a PDF file.",
      download: "Download CV (PDF)",
      body: [
        "A one-page CV for AI and backend roles.",
        "Want a version written for your role? Email me the role or a link to the job post. My work history is also on LinkedIn.",
      ],
    },
  },
  vi: {
    contact: "Nhắn Zalo cho mình",
    contactUrl: ZALO,
    how: "Xem cách mình làm",
    howUrl: "https://hclabs.co/#cach-lam",
    listUrl: "/vi/directories/",
    greeting: "Chào bạn, mình là Chính.",
    lead: "Công ty còn chạy bằng Excel với Zalo mà bắt đầu rối rồi thì mình làm phần mềm riêng cho.",
    paragraph:
      "HTX Chè Hảo Đạt đang chạy trên hệ thống HC Labs, công ty của mình, làm: đơn, kho, giao hàng với tiền về nằm chung một chỗ.",
    stackLine: "Trước đó mình làm ở Stringee 7 năm. Hiện ở Hà Nội.",
    cv: "Xem CV",
    email: "Gửi email",
    heatmapTitle: "2026, từng ngày",
    contributionsUnit: "contribution trên GitHub",
    heatmapSummary:
      "{{total}} contribution trên GitHub từ {{from}} đến {{to}}, trong {{active}} ngày. Ngày nhiều nhất: {{busiestDate}}, {{busiestCount}} contribution.",
    heatmapNote:
      "Tính cả dự án open-source với dự án riêng của mình, không tính việc ở Stringee.",
    heatmapWindow: "6 tháng gần nhất",
    less: "Ít",
    more: "Nhiều",
    pinsTitle: "Bài đã đăng trong năm",
    mergedPrs: "Năm nay mình merge {{total}} pull request.",
    mergedPrsLink: "Xem {{public}} pull request public trên GitHub",
    workTitle: "Đã và đang làm",
    findingsTitle: "Cho AI agent làm thật thì học được gì",
    months: [
      "Th1",
      "Th2",
      "Th3",
      "Th4",
      "Th5",
      "Th6",
      "Th7",
      "Th8",
      "Th9",
      "Th10",
      "Th11",
      "Th12",
    ],
    cvPage: {
      title: "CV",
      description:
        "CV một trang của Hoàng Minh Chính cho vị trí AI và backend, xem hoặc tải về bằng file PDF.",
      download: "Tải CV (PDF)",
      body: [
        "CV một trang cho vị trí AI và backend.",
        "Cần bản viết riêng cho vị trí bên bạn thì cứ email cho mình tên vị trí hoặc link tuyển dụng nhé. Quá trình làm việc thì trên LinkedIn cũng có.",
      ],
    },
  },
};
