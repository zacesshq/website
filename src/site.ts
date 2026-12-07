export const SITE = {
  name: "Zacess",
  url: "https://zacess.com",
  email: "contact@zacess.com",
  // security reports only, so they never sit in the general inbox
  securityEmail: "security@zacess.com",
  github: "https://github.com/zacesshq",
  repo: "https://github.com/zacesshq/zacess",
  app: "https://app.zacess.com",
  discussions: "https://github.com/orgs/zacesshq/discussions",
};

// the header carries the five places a visitor is most likely to want next. Everything else is one
// click away in the footer, which keeps the row short enough to read at a glance
export const MAIN_NAV: { href: string; label: string; external?: boolean }[] = [
  { href: "/about/", label: "About" },
  { href: "/features/", label: "Features" },
  { href: "/themes/", label: "Themes" },
  { href: "/studio/", label: "Studio" },
  { href: "/docs/", label: "Docs" },
  { href: SITE.app, label: "Open the app", external: true },
];

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { href: SITE.app, label: "Open the app" },
      { href: "/profile/", label: "Accessibility profile" },
      { href: "/themes/", label: "Code themes" },
      { href: "/scenes/", label: "Terminal scenes" },
      { href: "/games/", label: "Terminal games" },
      { href: "/studio/", label: "Studio" },
    ],
  },
  // the documentation has its own sidebar, so one link to it stands in for a column of its sections
  {
    title: "Learn",
    links: [
      { href: "/features/", label: "Features" },
      { href: "/how-it-works/", label: "How it works" },
      { href: "/faq/", label: "FAQ" },
      { href: "/docs/", label: "Documentation" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "/about/", label: "About" },
      { href: "/open-source/", label: "Open source" },
      { href: SITE.discussions, label: "Discussions" },
      { href: SITE.github, label: "GitHub" },
      { href: "/roadmap/", label: "Roadmap" },
      { href: "/releases/", label: "Releases" },
    ],
  },
  {
    title: "Trust",
    links: [
      { href: "/accessibility/", label: "Accessibility" },
      { href: "/privacy/", label: "Privacy" },
      { href: "/security/", label: "Security" },
      { href: "/credits/", label: "Credits" },
      { href: "/contact/", label: "Contact" },
    ],
  },
];
