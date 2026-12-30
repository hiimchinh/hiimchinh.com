import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Trang chủ",
    posts: "Bài viết",
    tags: "Thẻ",
    about: "Giới thiệu",
    archives: "Lưu trữ",
    search: "Tìm kiếm",
    projects: "Dự án",
    switchLanguage: "English",
  },
  tree: {
    label: "Nội dung trang",
    kinds: {
      "field-report": "Chuyện làm thật",
      eval: "Đo thử, tính tiền",
      incident: "Sự cố",
      guide: "Cách làm",
    },
    faq: "Hỏi nhanh",
  },
  project: {
    status: "trạng thái",
    role: "vai trò",
    period: "thời gian",
    website: "website",
    code: "code",
    previous: "Dự án trước",
    next: "Dự án sau",
    simulated: "Số liệu giả lập",
    open: "Xem dự án",
  },
  pins: {
    title: "Ghim",
    hire: "Làm việc cùng mình",
    hireText:
      "Mình đang tìm việc remote mảng AI hoặc backend. Bên bạn cần thì nhắn mình nhé.",
    latest: "Bài mới nhất",
  },
  post: {
    publishedAt: "Đăng lúc",
    updatedAt: "Cập nhật",
    sharePostIntro: "Chia sẻ bài viết:",
    sharePostOn: "Chia sẻ bài viết lên {{platform}}",
    sharePostViaEmail: "Chia sẻ bài viết qua email",
    tagLabel: "Thẻ",
    backToTop: "Lên đầu trang",
    goBack: "Quay lại",
    editPage: "Sửa trang",
    previousPost: "Bài trước",
    nextPost: "Bài sau",
    onlyInEnglish: "Bài này hiện chỉ có bản tiếng Anh.",
    rawMarkdown: "Markdown",
    copyForLlm: "Copy cho LLM",
    contents: "Mục lục",
    agentDrafted:
      "Agent của tôi viết nháp bài này từ log và ghi chú của tôi. Mọi claim đều được đối chiếu với nguồn, và tôi đã duyệt.",
    ownerWrote:
      "Agent của tôi viết nháp bài này từ log của tôi và đối chiếu mọi claim; tôi viết phần mở đầu và quan điểm, phần còn lại tôi duyệt.",
    copiedForLlm: "Đã copy",
    openIn: "Mở trong",
  },
  pagination: {
    prev: "Trước",
    next: "Sau",
    page: "Trang",
  },
  home: {
    socialLinks: "Liên kết",
    featured: "Nổi bật",
    recentPosts: "Bài mới",
    allPosts: "Tất cả bài viết",
    selectedProjects: "Dự án",
  },
  footer: {
    copyright: "Bản quyền",
    allRightsReserved: "Đã đăng ký bản quyền.",
  },
  pages: {
    tagTitle: "Thẻ",
    tagDesc: "Các bài viết có thẻ",

    tagsTitle: "Thẻ",
    tagsDesc: "Tất cả thẻ dùng trong bài viết.",

    postsTitle: "Bài viết",
    postsDesc: "Mình viết được bao nhiêu thì ở đây hết.",

    archivesTitle: "Lưu trữ",
    archivesDesc: "Tất cả bài viết theo thời gian.",

    searchTitle: "Tìm kiếm",
    searchDesc: "Tìm bài viết ...",

    projectsTitle: "Dự án",
    projectsDesc: "Mấy thứ mình đã và đang làm.",
  },
  meta: {
    homeDesc:
      "Kỹ sư AI / backend ở Hà Nội, đang tìm việc remote, từng làm việc tại Stringee và Cogover; ghi chép về việc đưa AI agent vào vận hành thật.",
    postsDesc:
      "Tất cả bài viết của Chính về việc làm phần mềm, xếp từ mới đến cũ.",
    tagsDesc: "Các chủ đề Chính viết, xếp theo thẻ.",
    tagDesc: 'Bài viết của Chính có thẻ "{{tag}}".',
    archivesDesc: "Bài viết của Chính theo năm và tháng.",
    searchDesc: "Tìm bài viết trên trang của Chính.",
  },
  projectStatus: {
    active: "Đang làm",
    paused: "Tạm dừng",
    archived: "Đã kết thúc",
  },
  a11y: {
    skipToContent: "Bỏ qua tới nội dung",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
    toggleTheme: "Đổi giao diện sáng/tối",
    searchPlaceholder: "Tìm bài viết...",
    noResults: "Không có kết quả",
    goToPreviousPage: "Tới trang trước",
    goToNextPage: "Tới trang sau",
  },
  socials: {
    email: "Gửi email cho {{name}}",
    profile: "{{name}} trên {{network}}",
  },
  notFound: {
    title: "404 Không tìm thấy",
    message: "Không tìm thấy trang",
    goHome: "Về trang chủ",
  },
} satisfies UIStrings;
