export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

export const github = "https://github.com/pathakHemanta";
export const linkedin = "https://www.linkedin.com/in/hemanta-p-073aaa191/";

export const technologies = [
  { area: "Backend", tools: ["C#", "ASP.NET Core", "Java", "Spring Boot", "Node.js", "Django"] },
  {
    area: "Frontend",
    tools: ["Angular", "React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    area: "Data & infrastructure",
    tools: ["SQL Server", "MongoDB", "Azure DevOps", "AWS CloudWatch", "Docker", "Git"],
  },
];

export const experiences = [
  {
    title: "Software Engineer",
    company_name: "Meyer Distributing",
    date: "Jan 2024 - Present",
    points: [
      "Led the migration from ASP.NET Web Forms to ASP.NET Core microservices behind an API gateway and reverse proxy.",
      "Built Angular and ASP.NET Core tools for tickets and releases that improved developer productivity by 50%.",
      "Automated freight quotes and shipments through carrier APIs and tested the integrations with NUnit.",
      "Optimized SQL Server stored procedures, automated vendor invoice imports and deployed services through Azure DevOps.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Technova Global",
    date: "May 2023 - Dec 2023",
    points: [
      "Built a Spring and React staffing platform that reduced manual work by 40%.",
      "Tracked availability in real time and automated project matching, speeding up selection by 50%.",
      "Developed order tracking for Meyer Logistics using ASP.NET Razor Pages.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "Freelance",
    date: "Apr 2021 - Present",
    points: [
      "Built over 25 websites with React and WordPress for clients in healthcare, education and other industries.",
      "Turned client requirements into Figma designs, implemented the sites and improved page speed and search visibility.",
    ],
  },
  {
    title: "Full-Stack Developer Intern",
    company_name: "IBM Tech Grant",
    date: "Jan 2022 - May 2023",
    points: [
      "Led a team that built more than 20 websites and developed REST APIs with Spring Boot, Django and Node.js.",
      "Implemented authentication and data processing. Received the Best Team Lead award in spring and fall 2022.",
    ],
  },
  {
    title: "Application Developer Intern",
    company_name: "DXC Technology",
    date: "Jun 2022 - Aug 2022",
    points: [
      "Built an AWS CloudWatch dashboard for more than 10,000 application events per day and an OpenSearch interface for logs.",
      "Added logging to four apps and cut deployment time by 40% with Jenkins automation.",
    ],
  },
];

export const projects = [
  {
    name: "BioLineRx",
    description:
      "Built a React site that introduces the company’s therapeutics and guides visitors from its research focus to its development programs.",
    tags: ["React", "SCSS", "Node.js", "MongoDB"],
    image: "/biolinerx.webp",
    demo: "https://bioline-rx-website-785368.netlify.app/",
  },
  {
    name: "Accent Therapeutics",
    description:
      "Developed a WordPress site that connects the science behind RNA-targeted cancer therapies with the company’s drug pipeline.",
    tags: ["WordPress", "PHP", "JavaScript"],
    image: "/accent.webp",
    demo: "https://develop--accent-tx-long-scroll-tall-tower.netlify.app/",
  },
  {
    name: "ARTBIO",
    description:
      "Built a WordPress site that uses scientific illustrations to explain ARTBIO’s approach to cancer care.",
    tags: ["WordPress", "PHP", "JavaScript"],
    image: "/artbio.webp",
    demo: "https://develop--artbio-steel-swordfish.netlify.app/",
  },
  {
    name: "GlossaPrep",
    description:
      "Built a site for an education consultancy in Nepal where students can explore its services and request a consultation.",
    tags: ["React", "Tailwind CSS", "Node.js", "MongoDB"],
    image: "/glossa.webp",
  },
  {
    name: "DTx Pharma",
    description:
      "Developed a site introducing the FALCON platform, with separate sections for RNA delivery research and the therapy pipeline.",
    tags: ["React", "SCSS", "Node.js", "MongoDB"],
    image: "/dtx.webp",
  },
  {
    name: "Averitas Pharma",
    description:
      "Built a patient education site that helps people understand diabetic nerve pain and prepare questions for their doctor.",
    tags: ["WordPress", "PHP", "JavaScript"],
    image: "/averitas.webp",
    demo: "https://develop--loyal-neptune-unbranded-0f6861.netlify.app/",
  },
];
