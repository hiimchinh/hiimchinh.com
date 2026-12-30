import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Home",
    posts: "Posts",
    tags: "Tags",
    about: "About",
    projects: "Projects",
    switchLanguage: "Tiếng Việt",
    archives: "Archives",
    search: "Search",
  },
  post: {
    publishedAt: "Published at",
    updatedAt: "Updated",
    sharePostIntro: "Share this post:",
    sharePostOn: "Share this post on {{platform}}",
    sharePostViaEmail: "Share this post via email",
    tagLabel: "Tags",
    backToTop: "Back to top",
    goBack: "Go back",
    editPage: "Edit page",
    previousPost: "Previous Post",
    nextPost: "Next Post",
    onlyInEnglish: "This post is only available in English.",
    rawMarkdown: "Markdown",
    copyForLlm: "Copy for LLM",
    contents: "Contents",
    agentDrafted:
      "My agent drafted this post from my logs and notes. Every claim was checked against its source, and I approved it.",
    ownerWrote:
      "My agent drafted this from my logs and checked every claim; I wrote the opening and the opinion and approved the rest.",
    copiedForLlm: "Copied",
    openIn: "Open in",
  },
  pagination: {
    prev: "Prev",
    next: "Next",
    page: "Page",
  },
  home: {
    socialLinks: "Social Links",
    featured: "Featured",
    recentPosts: "Recent Posts",
    allPosts: "All Posts",
    selectedProjects: "Projects",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
    cookies: "Cookies",
  },
  consent: {
    label: "Cookies",
    text: "Can I count this visit? If you say yes, Google Analytics sets a cookie, and I see which pages people read.",
    accept: "Yes",
    decline: "No",
  },
  pages: {
    tagTitle: "Tag",
    tagDesc: "All the articles with the tag",

    tagsTitle: "Tags",
    tagsDesc: "All the tags used in posts.",

    postsTitle: "Posts",
    postsDesc: "All the articles I've posted.",

    archivesTitle: "Archives",
    archivesDesc: "All the articles I've archived.",

    searchTitle: "Search",
    searchDesc: "Search any article ...",

    projectsTitle: "Projects",
    projectsDesc: "Things I have built or am building.",
  },
  meta: {
    homeDesc:
      "AI / backend engineer in Hanoi, open to remote roles. Formerly at Stringee and Cogover; field reports on putting AI agents into operations.",
    postsDesc:
      "All posts by Chinh Hoang on building software and running AI agents in real operations, newest first.",
    tagsDesc:
      "Topics in Chinh Hoang's posts, from AI agents and Claude Code to Cloudflare and security, grouped by tag.",
    tagDesc:
      'Posts by Chinh Hoang tagged "{{tag}}", with commands and numbers from his own work.',
    archivesDesc:
      "Every post by Chinh Hoang by year and month, from the first one in 2021 to the latest.",
    searchDesc:
      "Search the posts on Chinh Hoang's site: AI agents, Claude Code, Cloudflare, git and security.",
    projectsDesc:
      "Software Chinh Hoang has built or is building, with his role, the period and the stack of each project.",
  },
  projectStatus: {
    active: "Active",
    paused: "Paused",
    archived: "Archived",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    searchPlaceholder: "Search posts...",
    noResults: "No results found",
    goToPreviousPage: "Go to previous page",
    goToNextPage: "Go to next page",
  },
  socials: {
    email: "Send an email to {{name}}",
    profile: "{{name}} on {{network}}",
  },
  notFound: {
    title: "404 Not Found",
    message: "Page Not Found",
    goHome: "Go back home",
  },
} satisfies UIStrings;
