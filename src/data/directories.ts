import type { Locale } from "@/utils/locale-posts";

type Text = Record<Locale, string>;

/**
 * What HC Labs and Chinh made that anyone can open today. Each has a page here
 * with the way out to it, as each group in the site tree lists pages of this
 * site. Add a tool when it is public; goixenang.com stays
 * out; so do the OCOP score, Thuế Hộ and the price list, which belong to hclabs.co.
 */
export const directories: {
  slug: string;
  /** The tool itself. */
  url: string;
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
];
