import { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    id: "The Compounding Warehouse",
    role: "Frontend Developer",
    organisation: "The Compounding Warehouse",
    period: "Jan 2024 – Jul 2025",
    summary:
      "Frontend development for a production web application serving thousands of users monthly, with a focus on reusable components, responsive interfaces, and reliable delivery.",
    highlights: [
      "Built and maintained responsive production interfaces using React, Next.js, and Tailwind CSS.",
      "Developed reusable UI components that improved consistency and reduced new page development time by approximately 30%.",
      "Collaborated with designers in an Agile environment to deliver features from design handoff through to production.",
      "Resolved UI and cross-browser issues while contributing to code reviews and testing practices.",
    ],
    tech: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Git", "GitHub"],
    liveUrl: "https://thecompoundingwarehouse.com.au/",
  },
  {
    id: "BTC.com.au",
    role: "Junior Frontend Developer",
    organisation: "BTC.com.au",
    period: "Oct 2021 – Jul 2022",
    summary:
      "Frontend development focused on translating designs into responsive, pixel-accurate web interfaces while working collaboratively within an Agile development team.",
    highlights: [
      "Converted Figma designs into responsive web pages using HTML, CSS, JavaScript, React, and Next.js.",
      "Collaborated with the development team throughout sprint planning, daily standups, and retrospectives.",
      "Participated in peer code reviews and implemented feedback to improve code quality and development practices.",
      "Used Git and GitHub for version control, managing branches and pull requests in a collaborative environment.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Git", "GitHub"],
    note: "Site no longer live (company has since closed). Screenshots show the original site.",
    screenshots: [
      {
        src: "/work/btc/home-1.jpg",
        alt: "BTC.com.au landing page hero section",
        caption: "Hero and primary call to action",
      },
      {
        src: "/work/btc/home-2.jpg",
        alt: "BTC.com.au landing page features section",
        caption: "Features section",
      },
      {
        src: "/work/btc/home-3.jpg",
        alt: "BTC.com.au landing page footer and contact",
        caption: "Footer and contact",
      },
    ],
  },
  {
    id: "Angeline Psychology",
    role: "Freelance Frontend Developer",
    organisation: "Angeline Psychology",
    period: "",
    summary:
      "End-to-end site build for a Psychology practice, from platform selection through to launch.",
    highlights: [
      "Worked within the client’s existing Wix subscription, which they had committed to for a five-year period, and developed the website on the Wix platform accordingly.",
      "Handled domain setup and configuration for angelinedalmau.com",
      "Built the site to be easy for a non-technical client to maintain independently",
    ],
    tech: ["Wix", "Domain Management", "Client Communication"],
    liveUrl: "https://angelinedalmau.com",
  },

  {
    id: "Fintacs Tax",
    role: "Freelance Frontend Developer",
    organisation: "Fintacs Tax",
    period: "",
    summary:
      "End-to-end website build for a professional tax and accounting business, focused on creating a modern, responsive online presence while delivering a website that is easy for the client to manage and maintain.",
    highlights: [
      "Built a modern, responsive website using Next.js, JavaScript, and CSS Modules, tailored to the needs of a professional tax and accounting business.",

      "Configured the domain and website deployment for fintacstax.com.au and ensured the site was ready for the client’s ongoing use.",
    ],
    tech: ["Next.js", "JavaScript", "CSS Modules", "Responsive Design"],
    liveUrl: "https://fintacstax.com.au/",
  },
  {
    id: "CorePlex Business Advisory",
    role: "Freelance Frontend Developer",
    organisation: "CorePlex Business Advisory",
    period: "",
    summary:
      "End-to-end website build for a Sydney-based business advisory firm, focused on presenting complex financial services through a modern and professional online presence.",
    highlights: [
      "Built the website from scratch using Next.js, React, and Tailwind CSS.",
      "Developed structured service pages covering strategic planning, financial advisory, escrow services, and structured finance.",
      "Optimised image delivery using Next.js Image and configured continuous deployment through Netlify and GitHub.",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Netlify", "GitHub"],
    liveUrl: "https://coreplex.netlify.app/",
  },
  {
    id: "Petals Blooms",
    role: "Freelance Frontend Developer",
    organisation: "Petals Blooms",
    period: "",
    summary:
      "WordPress e-commerce website focused on easy client management and cost-effective development.",
    highlights: [
      "Built a self-manageable online store using WordPress and WooCommerce.",
      "Configured WooCommerce and additional SEO functionality to provide the features and structure expected from a professional e-commerce website.",
      "Delivered a cost-effective alternative to a fully custom e-commerce solution.",
    ],
    tech: ["WordPress", "WooCommerce", "Hostinger", "SEO", "E-commerce"],
    liveUrl: "https://khaki-octopus-929052.hostingersite.com/",
  },
];
