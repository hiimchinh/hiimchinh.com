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
    faq: "Hỏi nhanh",
    directories: "Danh bạ",
    directoriesDesc:
      "Mấy công cụ bên mình làm, mỗi cái lo một việc, phần lớn là miễn phí. Bấm vào từng cái để xem nó làm được gì.",
    moreDirectories: "Công cụ khác",
    moreProjects: "Dự án khác",
  },
  project: {
    status: "trạng thái",
    role: "vai trò",
    period: "thời gian",
    website: "website",
    code: "code",
    previous: "Trước",
    next: "Tiếp theo",
    type: "loại",
    maker: "ai làm",
    live: "đang chạy",
    simulated: "Số liệu giả lập",
    open: "Xem dự án",
  },
  pins: {
    title: "Ghim",
    project: "Có dự án hợp thì làm cùng mình",
    projectText:
      "Đơn một file, tiền về một file, khách nào còn nợ thì phải ngồi cộng lại? Kể mình nghe đang vướng chỗ nào.",
    hire: "Mình cũng nhận việc",
    hireText:
      "Việc remote mảng AI hoặc backend. Bên bạn cần thì nhắn mình nha.",
    list: "Phần mềm bên mình làm",
    listText: "Có cái miễn phí, mở ra là dùng được luôn.",
    listButton: "Xem danh sách",
    openList: "Xem danh sách",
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
    cookies: "Cookie",
  },
  consent: {
    label: "Cookie",
    text: "Cho mình đếm lượt xem nhé? Nếu bạn đồng ý, Google Analytics sẽ lưu một cookie, để mình biết trang nào được đọc nhiều.",
    accept: "Đồng ý",
    decline: "Không",
  },
  pages: {
    tagTitle: "Thẻ",
    tagDesc: "Các bài viết có thẻ",

    tagsTitle: "Thẻ",
    tagsDesc: "Tất cả thẻ dùng trong bài viết.",

    postsTitle: "Bài viết",
    postsDesc: "Tất cả bài mình đã viết.",

    archivesTitle: "Lưu trữ",
    archivesDesc: "Tất cả bài viết theo thời gian.",

    searchTitle: "Tìm kiếm",
    searchDesc: "Tìm bài viết ...",

    projectsTitle: "Dự án",
    projectsDesc: "Các dự án mình đã và đang làm.",
  },
  meta: {
    homeDesc:
      "Hoàng Minh Chính làm phần mềm riêng cho công ty còn chạy bằng Excel với Zalo, như HTX Chè Hảo Đạt. Trước đó từng làm việc tại Stringee và Cogover.",
    postsDesc:
      "Tất cả bài viết của Chính về việc làm phần mềm và đưa AI agent vào vận hành thật, xếp từ mới đến cũ.",
    tagsDesc:
      "Các chủ đề Chính viết, từ AI agent, Claude Code tới Cloudflare và bảo mật, xếp theo thẻ.",
    tagDesc:
      'Bài viết của Chính có thẻ "{{tag}}", kèm lệnh và số liệu lấy từ việc mình làm thật.',
    archivesDesc:
      "Tất cả bài viết của Chính theo năm và tháng, từ bài đầu tiên năm 2021 tới bài mới nhất.",
    searchDesc:
      "Tìm bài viết trên trang của Chính: AI agent, Claude Code, Cloudflare, git và bảo mật.",
    projectsDesc:
      "Các phần mềm Chính đã và đang làm, kèm vai trò, thời gian và công nghệ dùng trong từng dự án.",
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
