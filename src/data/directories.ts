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

/** Directories on the site; each has a page of the same name. */
export const directories: {
  slug: string;
  title: Text;
  short: Text;
  count: number;
}[] = [
  {
    slug: "business-software-vietnam",
    title: {
      en: "Business software in Vietnam",
      vi: "Phần mềm cho doanh nghiệp",
    },
    short: {
      en: "What 50 products cost, from the vendors' own pages",
      vi: "50 phần mềm giá bao nhiêu, lấy từ trang của hãng",
    },
    count: software.products.length,
  },
];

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
      "The lowest paid price each vendor shows on its own site. Open the name to see the page it came from.",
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
      "Giá trả phí thấp nhất mà hãng để trên trang của họ. Bấm vào tên là ra đúng trang mình lấy giá.",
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
