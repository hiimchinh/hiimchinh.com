import type { Locale } from "@/utils/locale-posts";
import software from "./directories/business-software-vietnam.json";

export type Product = {
  slug: string;
  name: string;
  group: string;
  source: string;
  price?: number;
  currency?: "VND" | "USD";
  per?: string;
  free?: boolean;
  /** The source page looks out of date; ask the vendor. */
  confirm?: boolean;
};

type Text = Record<Locale, string>;

/**
 * Software of ours that anyone can open today. The site tree links to it from
 * every page, so a visitor and a search engine always find the way to us. Add a
 * tool when it is public; goixenang.com stays out.
 */
export const ownSoftware: { url: string; title: Text; short: Text }[] = [
  {
    url: "https://hclabs.co/viet-phan-mem-theo-yeu-cau/",
    title: { en: "Custom business software", vi: "Phần mềm làm riêng" },
    short: {
      en: "For companies that run on spreadsheets and Zalo: orders, stock, deliveries, payments.",
      vi: "Cho công ty đang chạy bằng Excel với Zalo: đơn, kho, giao hàng, tiền về, công nợ.",
    },
  },
  {
    url: "https://colliedesk.com/",
    title: { en: "Colliedesk", vi: "Colliedesk" },
    short: {
      en: "Open-source help desk for small support teams. One flat price for the whole team.",
      vi: "Help desk open-source cho team support nhỏ. Một giá cho cả team, không tính theo đầu người.",
    },
  },
  {
    url: "https://hclabs.co/kiem-tra-website/",
    title: { en: "Website check", vi: "Kiểm tra website" },
    short: {
      en: "Paste your address and see what is wrong with the site. In Vietnamese.",
      vi: "Dán địa chỉ website vào là biết đang lỗi chỗ nào.",
    },
  },
  {
    url: "https://ocop.hclabs.co/",
    title: { en: "OCOP score", vi: "Chấm OCOP" },
    short: {
      en: "Score a product against Vietnam's 2026 OCOP criteria. Free, no sign-up.",
      vi: "Tự chấm sản phẩm được mấy sao OCOP theo bộ tiêu chí 2026. Miễn phí, không cần đăng ký.",
    },
  },
  {
    url: "https://colliedesk.com/migrate",
    title: { en: "Help desk export", vi: "Lấy dữ liệu help desk" },
    short: {
      en: "Get every ticket and reply out of Freshdesk, Zendesk or Help Scout.",
      vi: "Lấy hết ticket với câu trả lời ra khỏi Freshdesk, Zendesk hay Help Scout.",
    },
  },
  {
    url: "https://github.com/hiimchinh/thue-ho",
    title: { en: "Thuế Hộ", vi: "Thuế Hộ" },
    short: {
      en: "Vietnam's household business tax rules as code, each number with its legal source.",
      vi: "Luật thuế hộ kinh doanh viết thành code, số nào cũng dẫn về văn bản gốc.",
    },
  },
  {
    url: "https://github.com/hclabsco/laravel-model-sync",
    title: { en: "Laravel Model Sync", vi: "Laravel Model Sync" },
    short: {
      en: "Laravel Go models from your database, with a CI check when they drift.",
      vi: "Sinh model Laravel Go từ database có sẵn, lệch là CI báo ngay.",
    },
  },
];

/** The price list: a page of ours that people search for. */
export const priceList = {
  slug: "business-software-vietnam",
  title: {
    en: "Business software in Vietnam: prices",
    vi: "Phần mềm cho doanh nghiệp: giá bao nhiêu",
  } satisfies Text,
  navTitle: { en: "50 software prices", vi: "Giá 50 phần mềm" } satisfies Text,
  short: {
    en: "What 50 products cost, from the vendors' own pages",
    vi: "50 phần mềm giá bao nhiêu, lấy từ trang của hãng",
  } satisfies Text,
};

export const softwareCheckedAt = software.checkedAt;
export const softwareProducts = software.products as Product[];

export const softwareGroups: [string, Text][] = [
  ["ban-hang", { en: "Sales and shops", vi: "Bán hàng" }],
  ["nha-hang", { en: "Restaurants", vi: "Nhà hàng" }],
  ["ke-toan", { en: "Accounting", vi: "Kế toán" }],
  ["hoa-don", { en: "E-invoices", vi: "Hoá đơn điện tử" }],
  ["erp", { en: "ERP", vi: "ERP" }],
  ["doanh-nghiep", { en: "Company management", vi: "Quản lý doanh nghiệp" }],
  ["crm", { en: "CRM", vi: "CRM" }],
  ["nhan-su", { en: "HR and timekeeping", vi: "Nhân sự, chấm công" }],
  ["cong-viec", { en: "Tasks", vi: "Công việc" }],
  ["van-tai", { en: "Transport", vi: "Vận tải" }],
];

export const units: Record<string, Text> = {
  month: { en: "a month", vi: "mỗi tháng" },
  shop: { en: "per shop a month", vi: "mỗi cửa hàng, mỗi tháng" },
  branch: { en: "per branch a month", vi: "mỗi chi nhánh, mỗi tháng" },
  user: { en: "per user a month", vi: "mỗi người dùng, mỗi tháng" },
  userYear: { en: "per user a year", vi: "mỗi người dùng, mỗi năm" },
  year: { en: "a year", vi: "mỗi năm" },
  year3: { en: "a year for 3 users", vi: "mỗi năm, 3 người dùng" },
  once: { en: "one-time", vi: "mua một lần" },
  pack: { en: "for 300 invoices", vi: "gói 300 hoá đơn" },
  plan: { en: "Business plan", vi: "gói Business" },
};

export const priceChanges: { url: string; text: Text }[] = [
  {
    url: "http://vnpt-invoice.com.vn/hoa-don-dien-tu-tt/thong-bao-ap-dung-goi-khoi-tao-duy-tri-dich-vu-hoa-don-dien-tu-vnpt-invoice-tu-15-12-2026-287080",
    text: {
      en: "VNPT Invoice: setup and yearly fees for companies that sign up for the first time, since 15 December 2026.",
      vi: "VNPT Invoice: thêm phí khởi tạo với phí duy trì cho doanh nghiệp đăng ký lần đầu, từ 15/12/2026.",
    },
  },
  {
    url: "https://sinvoice.vn/2026/12/thong-bao-ap-dung-phi-duy-tri-dich-vu-viettel.html",
    text: {
      en: "Viettel S-Invoice: a yearly fee of 500.000đ per company, planned from 1 January 2027.",
      vi: "Viettel S-Invoice: thêm phí duy trì 500.000đ mỗi năm cho mỗi mã số thuế, dự kiến từ 01/01/2027.",
    },
  },
  {
    url: "https://sme.misa.vn/353963/dieu-chinh-gia-ban-phan-mem-ke-toan-misa-sme-ban-tra-phi-hang-nam/",
    text: {
      en: "MISA SME: new yearly prices from 15 January 2027. Whoever pays before that date keeps the old price.",
      vi: "MISA SME: đổi giá bản trả theo năm từ 15/01/2027. Trả tiền trước ngày đó thì vẫn giữ giá cũ.",
    },
  },
];

export const softwareCopy = {
  en: {
    intro:
      "The lowest paid price each vendor shows on its own site, with the page it came from.",
    ours: "Made by us",
    source: "source",
    changes: "Changing price now",
    checked: "Checked on",
    free: "free plan",
    none: "no price on the site",
    confirm: "the page looks old, ask the vendor",
    about:
      "I run HC Labs, which builds custom software, and I worked at Cogover until November 2026. Nobody pays to be here or to move up.",
    next: "Nothing on the list fits how your company works?",
    nextLink: "See the software I built for Hảo Đạt",
  },
  vi: {
    intro:
      "Giá trả phí thấp nhất mà hãng để trên trang của họ, dòng nào cũng có nguồn.",
    ours: "Bên mình làm",
    source: "nguồn",
    changes: "Đang đổi giá",
    checked: "Kiểm ngày",
    free: "có gói miễn phí",
    none: "không để giá trên trang",
    confirm: "trang có vẻ cũ rồi, nên hỏi lại hãng",
    about:
      "Mình có công ty HC Labs làm phần mềm riêng, và từng làm ở Cogover tới tháng 11/2026. Không ai trả tiền để có mặt hay được xếp lên trên.",
    next: "Xem hết mà không cái nào hợp với cách công ty bạn làm?",
    nextLink: "Xem phần mềm mình làm cho Hảo Đạt",
  },
} satisfies Record<Locale, Record<string, string>>;
