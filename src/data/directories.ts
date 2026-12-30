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
 * What HC Labs and Chinh made that anyone can open today. Each has a page here
 * with the way out to it, as each group in the site tree lists pages of this
 * site. Add a tool when it is public; goixenang.com stays out.
 */
export const directories: {
  slug: string;
  /** The tool itself. Without it the page here is the tool. */
  url?: string;
  title: Text;
  short: Text;
  type: Text;
  about: Text;
  points: Text[];
}[] = [
  {
    slug: "custom-software",
    url: "https://hclabs.co/viet-phan-mem-theo-yeu-cau/",
    title: { en: "Custom software", vi: "Phần mềm làm riêng" },
    short: {
      en: "For companies on spreadsheets and Zalo",
      vi: "Cho công ty đang chạy bằng Excel với Zalo",
    },
    type: { en: "Service", vi: "Dịch vụ" },
    about: {
      en: "Orders sit in one file, payments in another, debts in a third. HC Labs builds one system for all of it, the way your company already works, and one person stays in charge from start to finish.",
      vi: "Đơn một file, tiền về một file, công nợ lại một file khác. HC Labs làm phần mềm gom hết về một chỗ, theo đúng cách công ty đang làm, một người lo từ đầu tới cuối.",
    },
    points: [
      {
        en: "Two days to find where it is stuck, at no cost.",
        vi: "Tìm chỗ vướng trong hai ngày, 0 đồng.",
      },
      {
        en: "A small part first, at a fixed price.",
        vi: "Làm một phần nhỏ trước, giá chốt sẵn.",
      },
      {
        en: "Half when we sign, half when it works on your real data.",
        vi: "Trả một nửa khi ký, một nửa khi nghiệm thu trên số liệu thật.",
      },
    ],
  },
  {
    slug: "website-check",
    url: "https://hclabs.co/kiem-tra-website/",
    title: { en: "Website check", vi: "Kiểm tra website" },
    short: {
      en: "How your site looks on a phone",
      vi: "Xem web trên điện thoại trông thế nào",
    },
    type: { en: "Free tool", vi: "Công cụ miễn phí" },
    about: {
      en: "Paste the address of your site. The tool opens it on a phone, scores it and shows what makes it hard to read or press. The tool is in Vietnamese.",
      vi: "Dán địa chỉ web vào, công cụ mở trang đó trên một chiếc điện thoại, chấm điểm rồi chỉ ra chỗ nào khách khó đọc, khó bấm.",
    },
    points: [
      { en: "No sign-up.", vi: "Không cần đăng ký." },
      {
        en: "Made for owners, not for developers.",
        vi: "Làm cho chủ doanh nghiệp xem, không phải cho dân kỹ thuật.",
      },
    ],
  },
  {
    slug: "ocop-score",
    url: "https://ocop.hclabs.co/",
    title: { en: "OCOP score", vi: "Chấm OCOP" },
    short: {
      en: "How many OCOP stars a product would get",
      vi: "Sản phẩm được mấy sao OCOP",
    },
    type: { en: "Free tool", vi: "Công cụ miễn phí" },
    about: {
      en: "Pick a product type and tick what you already have. The tool adds up the score with the 2026 OCOP criteria (Decision 26/2026/QĐ-TTg) and shows what is missing.",
      vi: "Chọn loại sản phẩm, đánh dấu những gì cơ sở đang có. Công cụ cộng điểm theo bộ tiêu chí OCOP mới (Quyết định 26/2026/QĐ-TTg) rồi chỉ ra còn thiếu gì.",
    },
    points: [
      {
        en: "26 score sheets, from tea, rice and honey to community tourism.",
        vi: "26 bộ phiếu chấm, từ chè, gạo, mật ong tới du lịch cộng đồng.",
      },
      {
        en: "About 10 minutes, no sign-up.",
        vi: "Mất chừng 10 phút, không cần đăng ký.",
      },
      {
        en: "Your answers stay on your device.",
        vi: "Dữ liệu chỉ nằm trên máy của bạn.",
      },
    ],
  },
  {
    slug: "helpdesk-export",
    url: "https://colliedesk.com/migrate",
    title: { en: "Help desk export", vi: "Lấy dữ liệu help desk" },
    short: {
      en: "Get every reply out of your help desk",
      vi: "Lấy hết câu trả lời ra khỏi help desk",
    },
    type: { en: "Free scripts", vi: "Script miễn phí" },
    about: {
      en: "The CSV exports of Freshdesk, Zendesk and Help Scout leave the replies out. These scripts read them through the API and save them to files you keep.",
      vi: "File CSV của Freshdesk, Zendesk với Help Scout không có câu trả lời bên trong. Mấy script này đọc qua API rồi lưu hết về file của bạn.",
    },
    points: [
      {
        en: "Open source, and they only read from your help desk.",
        vi: "Open-source, chỉ đọc chứ không sửa gì trong help desk.",
      },
      {
        en: "Counts at the end, to compare before you cancel.",
        vi: "Cuối cùng có số đếm để đối chiếu trước khi huỷ gói.",
      },
      {
        en: "Not run against a live account yet, so check the counts.",
        vi: "Chưa chạy trên tài khoản thật nào, nên nhớ so lại số đếm.",
      },
    ],
  },
  {
    slug: "thue-ho",
    url: "https://github.com/hiimchinh/thue-ho",
    title: { en: "Thuế Hộ", vi: "Thuế Hộ" },
    short: {
      en: "Vietnam's household business tax as code",
      vi: "Luật thuế hộ kinh doanh viết thành code",
    },
    type: { en: "Open source", vi: "Open-source" },
    about: {
      en: "The revenue threshold for household business tax changed three times in 2026, and old numbers are still everywhere. Here every number points to the article of law it comes from.",
      vi: "Riêng năm 2026, ngưỡng doanh thu phải nộp thuế đổi ba lần, trên mạng vẫn đầy bài ghi số cũ. Ở đây số nào cũng trỏ về đúng điều, khoản của văn bản gốc.",
    },
    points: [
      {
        en: "The original documents are in the repository.",
        vi: "File văn bản gốc nằm luôn trong repo.",
      },
      {
        en: "Look up the rule as it was on a past date.",
        vi: "Tra được luật tại một ngày trong quá khứ.",
      },
      {
        en: "An estimate, not tax advice; no accountant has reviewed it yet.",
        vi: "Chỉ là ước tính, không thay tư vấn thuế, chưa có kế toán độc lập duyệt.",
      },
    ],
  },
  {
    slug: "laravel-model-sync",
    url: "https://github.com/hclabsco/laravel-model-sync",
    title: { en: "Laravel Model Sync", vi: "Laravel Model Sync" },
    short: {
      en: "Laravel Go models that match the database",
      vi: "Model Laravel Go luôn khớp với database",
    },
    type: { en: "Open source", vi: "Open-source" },
    about: {
      en: "Generates Laravel Go models from an existing database and fails CI when a model drifts from its table.",
      vi: "Sinh model Laravel Go từ database có sẵn. Model nào lệch với bảng thì CI báo lỗi ngay.",
    },
    points: [
      {
        en: "One command to check, one to add the missing fields.",
        vi: "Một lệnh để kiểm, một lệnh để thêm field còn thiếu.",
      },
      { en: "PostgreSQL only for now.", vi: "Hiện mới chạy với PostgreSQL." },
    ],
  },
  {
    slug: "business-software-vietnam",
    title: { en: "50 software prices", vi: "Giá 50 phần mềm" },
    short: {
      en: "What business software in Vietnam costs",
      vi: "Phần mềm cho doanh nghiệp giá bao nhiêu",
    },
    type: { en: "Price list", vi: "Bảng giá" },
    about: { en: "", vi: "" },
    points: [],
  },
];

/** Heading of the price list, which has its own page file. */
export const priceListTitle: Text = {
  en: "Business software in Vietnam: prices",
  vi: "Phần mềm cho doanh nghiệp: giá bao nhiêu",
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
