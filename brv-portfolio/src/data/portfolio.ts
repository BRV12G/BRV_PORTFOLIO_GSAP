/** Single source of truth for portfolio identity, links, projects and career history. */
export const portfolio = {
  identity: {
    name: "Bhairavi Gawas",
    firstName: "Bhairavi",
    lastName: "Gawas",
    designation: "Software Developer",
    tagline: "Building thoughtful digital experiences.",
    location: "Goa, India",
    email: "bhairavigawas9@gmail.com",
    phone: "+91 8668609621",
    resume: "/Bhairavi_Gawas_Resume.pdf",
  },
  links: {
    linkedin: "https://linkedin.com/in/bhairavi-gawas",
    github: "https://github.com/BRV12G",
    hackerRank: "https://www.hackerrank.com/profile/bhairavigawas9",
    portfolio: "https://bhairavi-gawas.vercel.app/",
  },
  education: [
    {
      qualification: "Bachelor of Engineering - Computer Engineering",
      institution: "Padre Conceição College of Engineering",
      result: "CGPA 8.53",
      period: "Aug 2021 - Dec 2025",
    },
  ],
  experience: [
    {
      role: "Junior Software Developer",
      organization: "Remote Software Solutions",
      period: "Jul 2025 - Present",
      location: "Porvorim",
      highlights: [
        "Build a full-stack Commission application with Flask, Jinja2, and PostgreSQL.",
        "Develop backend APIs and queries; integrate dynamic UI rendering with Flask routes.",
        "Improve performance and data consistency while collaborating through version control workflows.",
      ],
    },
    {
      role: "Software Intern",
      organization: "Remote Software Solutions",
      period: "Mar 2025 - May 2025",
      location: "Remote",
      highlights: [
        "Contributed features and fixes to GenCom using Next.js, NestJS, Node.js, PostgreSQL, and Tailwind CSS.",
        "Maintained database schemas and participated in remote agile reviews and technical discussions.",
      ],
    },
    {
      role: "Intern",
      organization: "Creative Capsule Infotech (I) Pvt Ltd.",
      period: "Jul 2024 - Aug 2024",
      location: "Verna",
      highlights: [
        "Led a five-person team building a quotes app with HTMX, Express, MongoDB, and DaisyUI.",
        "Managed 20 interns across teams for StockTracker, an investment analysis and RPA project.",
      ],
    },
    {
      role: "Frontend Intern",
      organization: "Nexocide Pvt Ltd.",
      period: "Jul 2024 - Aug 2024",
      location: "Remote",
      highlights: [
        "Built Next.js and Tailwind CSS components, forms, dashboards, tables, popups, and navigation.",
        "Created the Nexogo landing page and contributed to company projects.",
      ],
    },
  ],
  projects: [
    {
      name: "FitlifeAI - Voice Assistant",
      period: "Apr 2025",
      stack: ["Next.js", "React", "Tailwind", "Vapi", "Gemini", "Clerk", "Convex"],
      summary: "Voice-enabled fitness guidance with personalized workout and diet plans.",
      live: "https://fitlifeai-voice-assistant.vercel.app/",
      source: "https://github.com/BRV12G/fitlifeai-voice-assistant",
    },
    {
      name: "TrippiTron - AI Travel Planner",
      period: "Feb 2025",
      stack: ["React", "Vite", "Tailwind", "Firebase", "Google Maps"],
      summary: "AI-generated trip itineraries with authentication, maps, and trip management.",
      live: "https://trippitron.vercel.app/",
      source: "https://github.com/BRV12G/Trippitron-f",
    },
    {
      name: "Fusion Feast",
      period: "Jan 2025",
      stack: ["Next.js", "Node.js", "MongoDB", "Tailwind", "Stripe"],
      summary: "Food ordering platform with admin tools, payments, and real-time order management.",
      live: "https://pizza-darbarr2-cytp.vercel.app/",
      source: "https://github.com/BRV12G/pizzaDarbarr2",
    },
    {
      name: "Fitlife AI - Personalized Healthcare Engine",
      period: "Sep 2024",
      stack: ["React Native", "Django", "Python", "HuggingFace", "Keras"],
      summary: "Mobile-first health predictions with personalized diet, fitness, and nutrition guidance.",
      live: "https://drive.google.com/file/d/1dsOr6Fhyy2_2QQEiV1ShLt6rC1wRPYCQ/view?usp=sharing",
      source: "https://github.com/BRV12G",
    },
    {
      name: "Project Management System",
      period: "2023",
      stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      summary: "Staff task assignment and leave management for admins and employees.",
      source: "https://github.com/BRV12G/ProjectManagementSystem",
    },
  ],
  skills: {
    languages: ["C", "C++", "Java", "JavaScript", "TypeScript"],
    web: ["HTML", "CSS", "Tailwind CSS", "React", "Next.js", "Node.js", "PHP", "CakePHP", "HTMX", "Flask", "NestJS"],
    platforms: ["GitHub", "VS Code", "PyCharm", "IntelliJ IDEA", "Postman", "PostgreSQL", "MongoDB", "Docker"],
    soft: ["Public Speaking", "Team Collaboration", "Communication", "Ideation", "Event Management", "Leadership"],
  },
} as const;
