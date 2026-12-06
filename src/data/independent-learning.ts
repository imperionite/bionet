export interface LearningLink {
  label: "Transcript" | "Open Badge" | "Project Repository";
  url: string;
}

export interface LearningEntry {
  title: string;
  institution: string;
  programme?: string;
  date: string;
  period?: string;
  description: string;
  topics?: string[];
  links: LearningLink[];
}

// Listed newest first, based on the month and year of the credential.
export const independentLearning: LearningEntry[] = [
  {
    title: "Designing and Building Scalable Web Applications",
    institution: "Aalto University",
    date: "November 2023",
    description:
      "Explored the design and implementation of scalable web applications, including client-server architecture, deployment platforms, hosting, and architectural approaches to scalability.",
    topics: [
      "Web architecture",
      "Scalability",
      "Deployment",
      "System design",
      "Docker & Docker Compose",
      "Kubernetes",
      "NGINX",
      "Load balancing",
      "Kafka",
      "Redis",
      "PostgreSQL",
      "MiniKube",
      "Flyway",
      "Svelte",
      "Deno",
      "FastAPI",
      "Playwright",
      "Astro",
    ],
    links: [
      {
        label: "Transcript",
        url: "https://drive.google.com/file/d/1ea5Y-dlW3psbbrkso_PbGRHjUYFISqTC/view?usp=share_link",
      },
      {
        label: "Open Badge",
        url: "https://openbadgepassport.com/app/badge/info/645065",
      },
      {
        label: "Project Repository",
        url: "https://github.com/aiotrope/magnetar",
      },
    ],
  },
  {
    title: "Advanced Web Applications",
    institution: "LUT University",
    date: "July 2023",
    description:
      "Studied the development of full-stack web applications, covering frontend interfaces, backend services, data persistence, authentication, and input validation.",
    topics: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    links: [
      {
        label: "Transcript",
        url: "https://drive.google.com/file/d/1QTTVL1IEJXE8UslqRrSFRIaVqwfpo7U3/view?usp=share_link",
      },
      {
        label: "Open Badge",
        url: "https://openbadgepassport.com/app/badge/info/615559",
      },
      {
        label: "Project Repository",
        url: "https://github.com/aiotrope/xzymous",
      },
    ],
  },
  {
    title: "Full Stack Web Development",
    institution: "University of Helsinki",
    programme: "Open University Studies · Full Stack Open",
    date: "June 2023",
    description:
      "University studies in modern full-stack development, with coursework spanning JavaScript, React, React Native, TypeScript, GraphQL, relational databases, containers, and continuous integration.",
    topics: [
      "JavaScript",
      "React",
      "React Native",
      "TypeScript",
      "GraphQL",
      "PostgreSQL",
      "Docker",
      "CI",
      "Node.js",
      "Express",
      "MongoDB",
      "Jest",
      "Supertest",
      "Cypress",
      "REST APIs",
      "CI/CD",
      "Containerization",
      "GitHub Actions",
    ],
    links: [
      {
        label: "Transcript",
        url: "https://drive.google.com/file/d/1SqE4ngDCV_6_XL_NcbUbc_41N5PYh0_B/view?usp=share_link",
      },
      {
        label: "Project Repository",
        url: "https://github.com/aiotrope/synchro",
      },
    ],
  },
  {
    title: "Software Development Skills: Full-Stack",
    institution: "LUT University",
    date: "July 2022",
    description:
      "Focused on building a full-stack application, combining a JavaScript backend with a responsive web interface developed using HTML, CSS, and JavaScript.",
    topics: [
      "JavaScript",
      "HTML",
      "CSS",
      "Responsive web development",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "Angular",
      "MEAN stack",
    ],
    links: [
      {
        label: "Transcript",
        url: "https://drive.google.com/file/d/1QTTVL1IEJXE8UslqRrSFRIaVqwfpo7U3/view?usp=share_link",
      },
      {
        label: "Open Badge",
        url: "https://openbadgepassport.com/app/badge/info/548243",
      },
    ],
  },
  {
    title: "AMKoodari Training Programme",
    institution: "Metropolia University of Applied Sciences",
    programme: "Open University of Applied Sciences",
    date: "August 2021",
    description:
      "Completed a broad programme of programming and application-development studies, including modern web technologies, responsive interfaces, version control, and NoSQL databases.",
    topics: [
      "React and Redux",
      "Web development",
      "Bootstrap",
      "Git",
      "MongoDB",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    links: [
      {
        label: "Transcript",
        url: "https://drive.google.com/file/d/1Em8MbyFfKOlLF4jF0TWGm9P2DcjA7z5N/view?usp=share_link",
      },
      {
        label: "Open Badge",
        url: "https://openbadgepassport.com/app/badge/info/390010",
      },
    ],
  },
  {
    title: "Software Development Skills: Back-End",
    institution: "LUT University",
    date: "June 2021",
    description:
      "Introduced backend development through the design and implementation of RESTful services using Node.js, Express, and MongoDB.",
    topics: ["Node.js", "Express", "MongoDB", "REST APIs"],
    links: [
      {
        label: "Transcript",
        url: "https://drive.google.com/file/d/1QTTVL1IEJXE8UslqRrSFRIaVqwfpo7U3/view?usp=share_link",
      },
      {
        label: "Open Badge",
        url: "https://openbadgepassport.com/app/badge/info/387093",
      },
    ],
  },
  {
    title: "Web Technologies",
    institution: "Åbo Akademi University",
    date: "April 2021",
    description:
      "Studied web application fundamentals, including Internet protocols, stateless web services, persistence, ORM, authentication, session management, concurrency, and deployment considerations.",
    topics: [
      "Web services",
      "HTTP",
      "Persistence",
      "Authentication",
      "MVC",
      "Django",
      "Django REST framework",
      "PostgreSQL",
      "ORM",
      "React",
      "Deployment",
    ],
    links: [
      {
        label: "Transcript",
        url: "https://drive.google.com/file/d/108h4CvS1dkIDodbZVTrMuq1YMC9VZH_J/view?usp=sharing",
      },
      {
        label: "Open Badge",
        url: "https://openbadgepassport.com/app/badge/info/341254",
      },
      {
        label: "Project Repository",
        url: "https://github.com/it-teaching-abo-akademi/webshop-project-arnelimperial",
      },
    ],
  },
  {
    title: "JavaScript and TypeScript Foundations",
    institution: "Metropolia University of Applied Sciences",
    programme: "Open University of Applied Sciences",
    date: "March & May 2020",
    description:
      "Continued foundational programming studies with introductory JavaScript and TypeScript coursework.",
    topics: ["JavaScript", "TypeScript"],
    links: [
      {
        label: "Transcript",
        url: "https://drive.google.com/file/d/1SrBnO0CEfHlDX9WWvWlQn9aIzNwRZIMS/view?usp=sharing",
      },
    ],
  },
  {
    title: "Programming & Computing Foundations",
    institution: "Metropolia University of Applied Sciences",
    programme: "Open University of Applied Sciences",
    date: "April 2019",
    period: "Study period: 2017–2019",
    description:
      "Early university-level studies that established a foundation in programming, software development, web technologies, databases, and computer systems.",
    topics: [
      "C",
      "C++",
      "Java",
      "Python",
      "Ruby",
      "PHP",
      "C#",
      "HTML",
      "CSS",
      "JavaScript",
      "Android",
      "REST API Design",
      "SQL",
      "Relational Databases",
      "Unix/Linux",
      "Object-Oriented Programming",
    ],
    links: [
      {
        label: "Transcript",
        url: "https://drive.google.com/file/d/1Jf5lRBberUujYffNKrsN-YyYF4HGoJN4/view?usp=share_link",
      },
      {
        label: "Project Repository",
        url: "https://github.com/arnelimperial/Code-C?utm_source=chatgpt.com",
      },
    ],
  },
];
