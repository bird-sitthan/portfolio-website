export const skills = [
  "HTML5 / CSS3", "Tailwind CSS", "JavaScript (ES6+)", 
  "React.js", "Node.js", "Express.js", "MongoDB", "Git / GitHub", "PostgreSQL", "REST APIs"
];

export const projects = [
  {
    title: "OCCASION — Mix & Match Fashion E-Commerce Platform",
    period: "2026 – Present",
    role: "Backend Developer & Frontend Contributor",
    description: "Developing a MERN-stack web application featuring a Lookbook outfit recommendation system. Designed Cart/Checkout UI with HTML & Tailwind CSS, currently migrating to reusable React components and building Express/MongoDB backend APIs.",
    isLongOnly: false,
    sprints: [
      { name: "Sprint 1", url: "https://github.com/pathsharasakon-ws/group-project-3" },
      { name: "Sprint 2", url: "https://github.com/Bell914/jsd13-group3-HydraRanger-sprint2" }
    ]
  },
  {
    title: "Find Your Hat — Interactive CLI Maze Game",
    period: "2026",
    role: "Developer",
    description: "An interactive JavaScript terminal game where players navigate through a grid field to find their lost hat while avoiding holes and staying within boundaries. Built using object-oriented principles, Node.js readline-sync for user input handling, and dynamic grid rendering.",
    github: "https://github.com/bird-sitthan/jsd13-week09-react-assessment",
    isLongOnly: true
  },
  {
    title: "Clicker Game — Interactive DOM Web App",
    period: "2026",
    role: "Frontend Developer",
    description: "A responsive browser-based clicker game created with Vanilla JavaScript, HTML5, and CSS3. Features dynamic DOM manipulation for real-time score tracking, upgrade mechanics, and event-driven UI interactions.",
    github: "https://github.com/bird-sitthan/jsd13-week07-dom",
    isLongOnly: true
  }
];

export const experiences = [
  // แสดงผลหน้า Long เท่านั้น
  {
    company: "Independent Freelancer",
    role: "Freelance Gaming Services",
    period: "Late 2020 – Present",
    description: "Operated an independent gaming service business, managing client communications, paid boosting/trading services, and end-to-end service delivery.",
    isLongOnly: true
  },
  // 1. แสดงผลหน้าหลัก (Default) และ Long
  {
    company: "Independent Faceless YouTube Channel",
    role: "Content Creator & Channel Manager",
    period: "Mar 2023 – May 2024",
    description: "Managed full video production pipelines, scriptwriting, audio/video editing, and coordinated remote freelance talent to scale channel growth.",
    isLongOnly: false
  },
  // 2. แสดงผลหน้าหลัก (Default) และ Long
  {
    company: "Noria Digital",
    role: "SEO Specialist",
    period: "Aug 2019 – Nov 2020",
    description: "Executed link-building and on-page SEO strategies to enhance client search visibility, keyword ranking, and organic website traffic.",
    isLongOnly: false
  },
  // แสดงผลหน้า Long เท่านั้น
  {
    company: "A&W Restaurants, Inc.",
    role: "Station Chef",
    period: "Oct 2018 – Feb 2019",
    description: "Prepared menu items, maintained food safety standards, and generated over 1,000,000 JPY/month in restaurant revenue.",
    isLongOnly: true
  },
  // แสดงผลหน้า Long เท่านั้น
  {
    company: "Ethiopian Airlines",
    role: "Ground Staff Trainee",
    period: "Dec 2017 – Apr 2018",
    description: "Managed pre-flight logistics, check-in operations, and passenger services to ensure smooth connecting flights and timely aircraft departures.",
    isLongOnly: true
  },
  // แสดงผลหน้า Long เท่านั้น
  {
    company: "Freelance Translation",
    role: "Japanese Interpreter",
    period: "Feb 2017",
    description: "Provided Japanese-Thai-English interpretation for a Japanese influencer during a Chiang Rai tourism promotion in collaboration with TAT.",
    isLongOnly: true
  }
];

export const education = [
  {
    title: "Generation Thailand",
    detail: "Junior Software Developer Bootcamp",
    period: "2026 – Present",
    isLongOnly: false
  },
  {
    title: "Meio University (Japan)",
    detail: "Certificate in Japanese Language",
    period: "2018 – 2019",
    isLongOnly: false
  },
  {
    title: "Mae Fah Luang University",
    detail: "B.A. in Aviation Business Management",
    period: "2013 – 2018",
    isLongOnly: false
  },
  {
    title: "The Prince Royal’s College",
    detail: "High School Diploma in English-Japanese Program",
    period: "2006 – 2013",
    isLongOnly: true, // แสดงเฉพาะโหมด Long
  }
];