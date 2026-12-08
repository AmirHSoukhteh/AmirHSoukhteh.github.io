export const globalConfig = {
  site: {
    name: "Amir Hossein Soukhteh",
    role: "Data Analyst",
    description:
      "Portfolio of Amir Hossein Soukhteh, a data analyst working with SQL, Python, Excel, Power BI and Tableau.",
    url: "https://amirhsoukhteh.github.io",
  },
  navigation: {
    aria: "Main navigation",
    items: [
      { title: "Projects", href: "/projects/" },
      { title: "About", href: "/about/" },
    ],
  },
  social: [
    { label: "GitHub", url: "https://github.com/AmirHSoukhteh" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/amir-hossein-soukhteh/" },
    { label: "Telegram", url: "https://t.me/AHSoukhteh" },
    { label: "Email", url: "mailto:AHSoukhteh@gmail.com" },
  ],
} as const;
