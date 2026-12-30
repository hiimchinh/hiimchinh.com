import type { Locale } from "@/utils/locale-posts";

/** Answers are plain text: the page shows them and FAQPage data repeats them. */
export type Faq = {
  title: string;
  description: string;
  items: { question: string; answer: string; link?: [string, string] }[];
};

export const faq: Record<Locale, Faq> = {
  en: {
    title: "Quick answers",
    description:
      "Who Chinh Hoang is, what he builds and how to reach him, in a few sentences each.",
    items: [
      {
        question: "Who is Chinh Hoang?",
        answer:
          "Chinh Hoang (Hoàng Minh Chính) is an AI and backend engineer in Hanoi, Vietnam. He puts AI agents into real operations and measures what they do. He worked at Stringee from 2019 to November 2026 and runs his own company, HC Labs.",
      },
      {
        question: "What is he building now?",
        answer:
          "Colliedesk, an open-source help desk for small support teams, and an ERP that a manufacturer runs on every day. HC Labs builds and runs both.",
        link: ["projects", "See the projects"],
      },
      {
        question: "What did he do at Stringee and Cogover?",
        answer:
          "At Stringee he was a full-stack engineer on communication APIs and the StringeeX contact center. From 2024 he also worked on the web app of Cogover, a low-code platform, and owned its billing and subscription module.",
      },
      {
        question: "What do his AI agents do?",
        answer:
          "They write code, review each other's pull requests and run infrastructure. Hooks and guards stop them when they break a rule. The field reports say what worked, what broke and what it cost.",
        link: ["posts", "Read the posts"],
      },
      {
        question: "Is he open to work?",
        answer:
          "Yes, to remote roles as an AI or backend engineer. Write to chinh@hiimchinh.com.",
        link: ["cv", "Get the CV"],
      },
    ],
  },
  vi: {
    title: "Hỏi nhanh",
    description:
      "Hoàng Minh Chính là ai, đang làm gì và liên hệ thế nào, mỗi câu trả lời vài dòng.",
    items: [
      {
        question: "Hoàng Minh Chính là ai?",
        answer:
          "Hoàng Minh Chính (Chinh Hoang) là kỹ sư AI và backend ở Hà Nội. Chính đưa AI agent vào vận hành thật và đo xem chúng làm được gì. Chính làm ở Stringee từ 2019 đến tháng 11/2026 và có công ty riêng là HC Labs.",
      },
      {
        question: "Chính đang làm gì?",
        answer:
          "Colliedesk, một help desk open-source cho các team support nhỏ, và một ERP mà một doanh nghiệp sản xuất dùng hằng ngày. Cả hai do HC Labs xây và vận hành.",
        link: ["projects", "Xem các dự án"],
      },
      {
        question: "Chính đã làm gì ở Stringee và Cogover?",
        answer:
          "Ở Stringee, Chính là kỹ sư full-stack làm communication API và tổng đài StringeeX. Từ 2024, Chính làm thêm web app của Cogover, một nền tảng low-code, và phụ trách phân hệ billing và subscription.",
      },
      {
        question: "AI agent của Chính làm những việc gì?",
        answer:
          "Chúng viết code, review pull request của nhau và vận hành hạ tầng. Khi chúng phạm luật, các hook và guard sẽ chặn lại. Các bài viết kể việc gì chạy tốt, việc gì hỏng và tốn bao nhiêu.",
        link: ["posts", "Đọc các bài viết"],
      },
      {
        question: "Chính có đang tìm việc không?",
        answer:
          "Có, vị trí remote về AI hoặc backend. Bạn gửi email tới chinh@hiimchinh.com.",
        link: ["cv", "Xem CV"],
      },
    ],
  },
};
