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
  cv: string;
  email: string;
  heatmapTitle: string;
  contributionsUnit: string;
  heatmapSummary: string;
  less: string;
  more: string;
  pinsTitle: string;
  receiptsTitle: string;
  receiptsIntro: string;
  asOf: string;
  reproduce: string;
  receipts: {
    contributions: string;
    commits: string;
    mergedPrs: string;
    years: string;
    yearsSource: string;
  };
  workTitle: string;
  workLabel: string;
  fieldReports: string;
  months: string[];
  cvPage: { title: string; description: string; body: string[] };
};

export const home: Record<Locale, HomeCopy> = {
  en: {
    status: "Open to remote roles: AI / backend engineer",
    greeting: "Hi, I'm Chinh.",
    lead: "I put AI agents into real operations and measure what they do.",
    paragraph:
      "Seven years at Stringee (2019 – Nov 2026), on communication APIs and the StringeeX contact center. Every number on this page comes with its source or the command that reproduces it.",
    cv: "View CV",
    email: "Email me",
    heatmapTitle: "2026, day by day",
    contributionsUnit: "GitHub contributions",
    heatmapSummary:
      "{{total}} GitHub contributions from {{from}} to {{to}}, on {{active}} days. Busiest day: {{busiestDate}}, {{busiestCount}} contributions.",
    less: "Less",
    more: "More",
    pinsTitle: "Posts shipped this year",
    receiptsTitle: "Receipts",
    receiptsIntro: "Open a number to see how to check it yourself.",
    asOf: "as of",
    reproduce: "Reproduce",
    receipts: {
      contributions: "GitHub contributions in 2026",
      commits: "commits in 2026, as GitHub counts them",
      mergedPrs: "pull requests merged in 2026",
      years: "years at Stringee, 2019 – Nov 2026",
      yearsSource: "Employment dates on LinkedIn",
    },
    workTitle: "Where I worked",
    workLabel: "Employer",
    fieldReports: "Field reports",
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
      description: "How to get Chinh Hoang's CV for a role.",
      body: [
        "I send a one-page CV written for the role you are hiring for.",
        "Email me the role or a link to the job post. My work history is also on LinkedIn.",
      ],
    },
  },
  vi: {
    status: "Đang tìm việc remote: AI / backend engineer",
    greeting: "Chào bạn, mình là Chính.",
    lead: "Mình đưa AI agent vào vận hành thật và đo xem chúng làm được gì.",
    paragraph:
      "Bảy năm ở Stringee (2019 – 11/2026), làm communication API và tổng đài StringeeX. Mỗi con số trên trang này đều có nguồn hoặc lệnh để bạn tự kiểm lại.",
    cv: "Xem CV",
    email: "Gửi email",
    heatmapTitle: "2026, từng ngày",
    contributionsUnit: "contribution trên GitHub",
    heatmapSummary:
      "{{total}} contribution trên GitHub từ {{from}} đến {{to}}, trong {{active}} ngày. Ngày nhiều nhất: {{busiestDate}}, {{busiestCount}} contribution.",
    less: "Ít",
    more: "Nhiều",
    pinsTitle: "Bài đã đăng trong năm",
    receiptsTitle: "Số liệu có nguồn",
    receiptsIntro: "Mở một con số để xem cách tự kiểm lại.",
    asOf: "tính đến",
    reproduce: "Cách kiểm",
    receipts: {
      contributions: "contribution trên GitHub trong 2026",
      commits: "commit trong 2026, theo cách GitHub đếm",
      mergedPrs: "pull request đã merge trong 2026",
      years: "năm ở Stringee, 2019 – 11/2026",
      yearsSource: "Thời gian làm việc trên LinkedIn",
    },
    workTitle: "Nơi mình đã làm",
    workLabel: "Công ty",
    fieldReports: "Ghi chép từ công việc thật",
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
      description: "Cách nhận CV của Hoàng Minh Chính cho một vị trí.",
      body: [
        "Mình gửi CV một trang, viết riêng cho vị trí bạn đang tuyển.",
        "Bạn gửi email cho mình tên vị trí hoặc link tin tuyển dụng. Quá trình làm việc của mình cũng có trên LinkedIn.",
      ],
    },
  },
};
