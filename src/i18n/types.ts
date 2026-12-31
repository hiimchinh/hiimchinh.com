export interface UIStrings {
  nav: {
    home: string;
    posts: string;
    tags: string;
    about: string;
    projects: string;
    switchLanguage: string;
    archives: string;
    search: string;
  };
  tree: {
    label: string;
    faq: string;
    directories: string;
    directoriesDesc: string;
    moreDirectories: string;
    moreProjects: string;
  };
  project: {
    status: string;
    role: string;
    period: string;
    website: string;
    code: string;
    previous: string;
    next: string;
    type: string;
    maker: string;
    live: string;
    simulated: string;
    open: string;
  };
  pins: {
    title: string;
    project: string;
    projectText: string;
    hire: string;
    hireText: string;
    list: string;
    listText: string;
    listButton: string;
    openList: string;
  };
  post: {
    publishedAt: string;
    updatedAt: string;
    sharePostIntro: string;
    sharePostOn: string;
    sharePostViaEmail: string;
    tagLabel: string;
    backToTop: string;
    goBack: string;
    editPage: string;
    previousPost: string;
    nextPost: string;
    onlyInEnglish: string;
    rawMarkdown: string;
    copyForLlm: string;
    /** Heading of the contents list beside a long post. */
    contents: string;
    /** Under a post that went through the agent drafting flow (AGENTS.md). */
    agentDrafted: string;
    /** Under a post whose opening and opinion the owner wrote (vault-draft.ts). */
    ownerWrote: string;
    copiedForLlm: string;
    openIn: string;
  };
  pagination: {
    prev: string;
    next: string;
    page: string;
  };
  home: {
    socialLinks: string;
    featured: string;
    recentPosts: string;
    allPosts: string;
    selectedProjects: string;
  };
  footer: {
    copyright: string;
    allRightsReserved: string;
    /** Reopens the question about counting visits. */
    cookies: string;
  };
  consent: {
    label: string;
    text: string;
    accept: string;
    decline: string;
  };
  pages: {
    tagTitle: string;
    tagDesc: string;

    tagsTitle: string;
    tagsDesc: string;

    postsTitle: string;
    postsDesc: string;

    archivesTitle: string;
    archivesDesc: string;

    searchTitle: string;
    searchDesc: string;

    projectsTitle: string;
    projectsDesc: string;
  };
  /** Meta descriptions for listing pages; each must be unique on the site. */
  meta: {
    projectsDesc: string;
    homeDesc: string;
    postsDesc: string;
    tagsDesc: string;
    /** Uses the {{tag}} placeholder. */
    tagDesc: string;
    archivesDesc: string;
    searchDesc: string;
  };
  projectStatus: {
    active: string;
    paused: string;
    archived: string;
  };
  a11y: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    toggleTheme: string;
    searchPlaceholder: string;
    noResults: string;
    goToPreviousPage: string;
    goToNextPage: string;
  };
  /** Labels for social links; use the {{name}} and {{network}} placeholders. */
  socials: {
    email: string;
    profile: string;
  };
  notFound: {
    title: string;
    message: string;
    goHome: string;
  };
}
