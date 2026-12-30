import type { Locale } from "@/utils/locale-posts";

/**
 * Home page copy. The page is built around receipts: each number carries its
 * source or the command that reproduces it, so a reader can check it.
 */
export type HomeCopy = {
  status: string;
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
  receiptsTitle: string;
  receiptsIntro: string;
  asOf: string;
  reproduce: string;
  receipts: {
    commits: string;
    mergedPrs: string;
    ownerOnly: string;
    publicOnly: string;
    publicLink: string;
    years: string;
    yearsSource: string;
  };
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

/** The CV the site hands out. Source and conventions live in the job-search folder. */
export const CV_PDF = "/Chinh-Hoang-CV-AI-Backend.pdf";

/** The owner's GitHub profile photo. */
export const PHOTO = "/chinh-hoang.jpg";

export const home: Record<Locale, HomeCopy> = {
  en: {
    status: "Open to remote roles: AI / backend engineer",
    greeting: "Hi, I'm Chinh.",
    lead: "I put AI agents into real operations and measure what they do.",
    paragraph:
      "Seven years at Stringee (2019 – Nov 2026), on communication APIs and the StringeeX contact center.",
    stackLine: "Go, TypeScript, PostgreSQL · Hanoi, UTC+7",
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
    receiptsTitle: "Receipts",
    receiptsIntro: "Open a number to see how to check it yourself.",
    asOf: "as of",
    reproduce: "Reproduce",
    receipts: {
      commits:
        "commits in 2026, including private repos, as GitHub counts them",
      mergedPrs: "pull requests merged in 2026, including private repos",
      ownerOnly: "Counts private repos, so it needs the owner's login:",
      publicOnly: "Public repos only, no login needed:",
      publicLink: "see the query",
      years: "years at Stringee, 2019 – Nov 2026",
      yearsSource: "Employment dates on LinkedIn",
    },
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
        "Chinh Hoang's one-page CV for AI and backend roles, as a PDF.",
      download: "Download CV (PDF)",
      body: [
        "A one-page CV for AI and backend roles.",
        "Want a version written for your role? Email me the role or a link to the job post. My work history is also on LinkedIn.",
      ],
    },
  },
  vi: {
    status: "Đang tìm việc remote: AI / backend engineer",
    greeting: "Chào bạn, mình là Chính.",
    lead: "Mình cho AI agent làm việc thật, rồi đo xem nó làm được tới đâu.",
    paragraph:
      "Trước đó mình làm ở Stringee 7 năm (2019 – 11/2026), mảng API gọi điện, nhắn tin với tổng đài StringeeX.",
    stackLine: "Go, TypeScript, PostgreSQL · Hà Nội, UTC+7",
    cv: "Xem CV",
    email: "Gửi email",
    heatmapTitle: "2026, từng ngày",
    contributionsUnit: "contribution trên GitHub",
    heatmapSummary:
      "{{total}} contribution trên GitHub từ {{from}} đến {{to}}, trong {{active}} ngày. Ngày nhiều nhất: {{busiestDate}}, {{busiestCount}} contribution.",
    heatmapNote:
      "Đây là đồ mình tự làm, cả open-source lẫn private, không tính việc ở Stringee.",
    heatmapWindow: "6 tháng gần nhất thôi nhé",
    less: "Ít",
    more: "Nhiều",
    pinsTitle: "Bài đã đăng trong năm",
    receiptsTitle: "Số thật, tự kiểm được",
    receiptsIntro: "Bấm vào số nào thì xem được cách kiểm số đó.",
    asOf: "tính đến",
    reproduce: "Cách kiểm",
    receipts: {
      commits: "commit trong 2026, tính cả repo private, theo GitHub đếm",
      mergedPrs: "pull request đã merge trong 2026, tính cả repo private",
      ownerOnly:
        "Lệnh này đếm cả repo private nên phải là tài khoản của mình mới chạy được:",
      publicOnly: "Chỉ tính repo public thì ai cũng xem được:",
      publicLink: "xem truy vấn",
      years: "năm ở Stringee, 2019 – 11/2026",
      yearsSource: "Thời gian làm việc trên LinkedIn",
    },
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
        "CV một trang của Hoàng Minh Chính cho vị trí AI và backend, file PDF.",
      download: "Tải CV (PDF)",
      body: [
        "CV một trang cho vị trí AI và backend.",
        "Cần bản viết riêng cho vị trí bên bạn thì cứ email cho mình tên vị trí hoặc link tuyển dụng nhé. Quá trình làm việc thì trên LinkedIn cũng có.",
      ],
    },
  },
};
