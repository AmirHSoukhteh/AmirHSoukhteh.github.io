export const aboutConfig = {
  title: "About",

  description:
    "I’m a Data Science student with background in mathematics and a growing interest in Data Analytics, Industry works and Machine Learning. I enjoy working with data across different fields and turning complex datasets into meaningful insights. My goal is to understand the data, tell its story, and help people make better, data-driven decisions. I also enjoy the creative side of analytics—designing clear and intuitive dashboards that make insights easier to understand and act on.",

  // 1. ADD THIS MISSING IMAGE PROPERTY (Make sure the file exists in your public folder)
  image: "/assets/images/profile.jpg",

  stats: [
    { value: "10+", label: "Data projects" },
  ],

  skills: {
    tools: ["Python", "SQL", "Excel", "Power BI", "Tableau", "Git"],
    practice: [
      "Machine Learning",
      "Critical Thinking",
      "Data Visualization",
      "Storytelling",
    ],
  },

  experience: {
    title: "What I Work On",
    items: [
      {
        period: "Current",
        role: "Data Analytics & BI",
        company: "Independent Projects",
        description:
          "Building practical analytics projects using SQL, Excel, Power BI, Python, and real-world datasets, with a focus on data cleaning, modeling, analysis, visualization, and business insights.",
      },
      {
        period: "Academic",
        role: "Mathematics & Applications",
        company: "Shahid Beheshti University",
        description:
          "Developed a strong foundation in mathematics, statistics, analytical reasoning, and problem solving, graduating with a 16.88/20 GPA and ranking 3rd in my major.",
      },
    ],
  },

  academy: {
    title: "Education",
    items: [
      {
        period: "2026 – Current",
        role: "Data Science",
        company: "Shahid Beheshti University",
        companyUrl: "https://sbu.ac.ir/",
        description:
          "Recognized as an Exceptional Talented Student and admitted to a Master’s program without taking the national university entrance exam (Konkur).",
      },
      {
        period: "2022 – 2026",
        role: "Mathematics & Applications",
        company: "Shahid Beheshti University",
        companyUrl: "https://sbu.ac.ir/",
        description: "",
      },
    ],
  },

  connect: {
    title: "Contact",
    description:
      "I’m interested in junior and internship opportunities in data professional like Data Analyst, Data Scientist and BI Developer. If you’re working on a data-driven product, team, or project, feel free to get in touch.",
    
    // 2. ADD THIS MISSING LINKS OBJECT
    links: {
      github: {
        url: "https://github.com/yourusername",
        text: "GitHub",
      },
      linkedin: {
        url: "https://linkedin.com/in/yourusername",
        text: "LinkedIn",
      },
      email: {
        url: "mailto:your.email@example.com",
        text: "Email",
      },
    },
  },
};