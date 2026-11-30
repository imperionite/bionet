export interface Project {
  title: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  role: string;
  contributions: string[];
  technologies: string[];
  metrics?: {
    value: string;
    label: string;
    note?: string;
  }[];
  resultsNote?: string;
  links: {
    label: string;
    url: string;
  }[];
}

export const projects: Project[] = [
  {
    title: "Serverless-Based Internship Management System",
    subtitle:
      "A web-based internship management system for higher education institutions.",
    category: "CAPSTONE PROJECT",
    year: "2026",
    description:
      "Designed and developed a system to support internship administration and monitoring. The platform brings together student records, internship tracking, attendance, evaluations, document management, and reporting through a web application and backend REST API.",
    role: "Principal Developer · Research Author · Team Lead",
    contributions: [
      "Led the system's design, implementation, and deployment using a three-tier, serverless-compatible architecture.",
      "Developed backend REST API functionality for user management, student records, internships, attendance, evaluations, documents, and reports.",
      "Integrated Supabase PostgreSQL, authentication, and storage, with role-based and resource-level authorization for five user roles.",
      "Implemented automated unit and integration tests and incorporated test execution into GitHub Actions.",
      "Conducted requirements validation, usability evaluation, performance testing, and baseline security assessment.",
    ],
    technologies: [
      "TypeScript",
      "JavaScript",
      "React",
      "Vite",
      "Deno",
      "Hono",
      "PostgreSQL",
      "Supabase",
      "Python",
      "k6",
      "GitHub Actions",
    ],
    metrics: [
      {
        value: "383",
        label: "Automated tests passed",
        note: "0 failures",
      },
      {
        value: "4.90 / 5",
        label: "Requirements validation mean",
        note: "11 domain experts",
      },
      {
        value: "78.17 / 100",
        label: "System Usability Scale",
        note: "Good rating",
      },
      {
        value: "100 VUs",
        label: "Load test configuration",
        note: "Mean response: 6,064.8 ms",
      },
    ],
    resultsNote:
      "Load testing recorded 12.894 requests per second and a 1.942% failure rate under the tested 100-virtual-user configuration. These figures describe the observed test conditions, not a general performance guarantee.",
    links: [
      {
        label: "Backend Repository",
        url: "https://github.com/imperionite/sbims",
      },
      {
        label: "Frontend Repository",
        url: "https://github.com/imperionite/testbed-fe",
      },
      {
        label: "Live Site",
        url: "https://app.sbims.me",
      },
      {
        label: "Report",
        url: "https://drive.google.com/file/d/16aDl5WtPEV6oqigenptiajqTQpp0EZQY/view",
      },
    ],
  },
];
