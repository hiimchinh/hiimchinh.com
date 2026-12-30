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
          "Colliedesk, an open-source help desk for small support teams, and the ERP that the Hảo Đạt tea cooperative runs on. HC Labs builds and runs both.",
        link: ["projects", "See the projects"],
      },
      {
        question: "Which projects does he take?",
        answer:
          "Companies that run on spreadsheets and Zalo and have outgrown them: orders, stock, deliveries, payments and debts. He starts with one small part at a fixed price. If ready-made software is enough, he says so.",
        link: ["projects/hao-dat-erp", "See the Hảo Đạt project"],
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
      "Hoàng Minh Chính là ai, đang làm gì, liên hệ thế nào. Mỗi câu vài dòng thôi.",
    items: [
      {
        question: "Hoàng Minh Chính là ai?",
        answer:
          "Mình là Hoàng Minh Chính (Chinh Hoang), kỹ sư AI và backend ở Hà Nội. Mình cho AI agent làm việc thật, rồi đo xem nó làm được tới đâu. Mình làm ở Stringee từ 2019 tới tháng 11/2026, giờ có công ty riêng là HC Labs.",
      },
      {
        question: "Giờ mình đang làm gì?",
        answer:
          "Có hai thứ. Một là Colliedesk, help desk open-source cho mấy team support nhỏ. Hai là ERP mà HTX Chè Hảo Đạt đang dùng. Cả hai đều do HC Labs làm và lo vận hành luôn.",
        link: ["projects", "Xem các dự án"],
      },
      {
        question: "Mình hợp làm với công ty nào?",
        answer:
          "Công ty đang chạy bằng Excel với Zalo mà theo không kịp nữa: đơn, kho, giao hàng, tiền về, công nợ. Mình làm một phần nhỏ trước, giá chốt sẵn, dùng được rồi mới tính tiếp. Phần mềm bán sẵn mà đủ dùng thì mình khuyên mua luôn.",
        link: ["projects/hao-dat-erp", "Xem dự án Hảo Đạt"],
      },
      {
        question: "Ở Stringee với Cogover thì mình làm gì?",
        answer:
          "Ở Stringee mình làm full-stack, mảng API gọi điện, nhắn tin với tổng đài StringeeX. Từ 2024 thì làm thêm web app của Cogover, một nền tảng low-code, và lo hẳn phần billing với subscription.",
      },
      {
        question: "Agent của mình làm được việc gì?",
        answer:
          "Viết code, review pull request của nhau, lo cả server. Làm sai luật thì có hook với guard chặn lại. Cái gì chạy ngon, cái gì hỏng, tốn bao nhiêu thì mình viết hết trong mấy bài kia.",
        link: ["posts", "Đọc các bài viết"],
      },
      {
        question: "Mình có đang tìm việc không?",
        answer:
          "Có nhé, mình tìm việc remote mảng AI hoặc backend. Bạn cứ email chinh@hiimchinh.com.",
        link: ["cv", "Xem CV"],
      },
    ],
  },
};
