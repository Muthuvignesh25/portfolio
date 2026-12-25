import {
  FaJava,
  FaReact,
  FaAws,
  FaLinux,
} from "react-icons/fa";
import {
  SiJavascript,
  SiMysql,
  SiGo,
  SiRedis,
  SiApachekafka,
  SiSpring,
  SiSpringboot,
  SiSelenium,
  SiCucumber,
  SiGit,
  SiApachemaven,
} from "react-icons/si";
import {
  LuBinary,
  LuBrain,
  LuBoxes,
  LuWorkflow,
  LuFlaskConical,
  LuDatabase,
  LuPuzzle,
  LuNetwork,
  LuTarget,
  LuRocket,
  LuWrench,
  LuTrendingUp,
} from "react-icons/lu";
import ADPLogo from "../assets/images/ADP.svg";
import ComcastLogo from "../assets/images/Comcast.svg";
import CTSLogo from "../assets/images/CTS.svg";
import nailedIt2025 from "../assets/images/certifications/nailed-it-award-2025.png";
import spotlightH12026 from "../assets/images/certifications/spotlight-award-h1-2026.png";
import spotlightQ42026 from "../assets/images/certifications/spotlight-award-q4-2026.png";
import resumePdf from "../assets/MuthuvigneshN_Resume.pdf";

export const profile = {
  name: "Muthuvignesh",
  greeting: "Hi, I'm Muthuvignesh",
  summary:
    "Proficient Software Development Engineer with hands-on experience in developing, testing, and maintaining high-quality software solutions, with a strong track record of collaborating effectively with stakeholders. Experienced with the latest cutting-edge development tools and methodologies. Able to effectively self-manage during independent projects as well as collaborate productively as part of a team",
};

export const contact = {
  resumeLink:
    "https://drive.google.com/file/d/1YUk1EDlaHudPYp_4iYpwd9DAt-FSMzLE/view?usp=drive_link",
  resumeFile: resumePdf,
  phone: "9360162026",
  email: "vigneshviki1x@gmail.com",
  github: "https://github.com/Muthuvignesh25",
};

export const certifications = [
  { title: "Nailed It Award 2025", image: nailedIt2025 },
  { title: "Spotlight Award H1 2026", image: spotlightH12026 },
  { title: "Spotlight Award Q4 2026", image: spotlightQ42026 },
];

export const showAchievements = false;

const allNavItems = [
  { name: "Home", id: "home", offset: -90 },
  { name: "Skills", id: "skills-page", offset: -60 },
  { name: "Experience", id: "experience", offset: -60 },
  { name: "Achievements", id: "achievements", offset: -60 },
  { name: "Certifications", id: "certifications", offset: -60 },
  { name: "Contact", id: "contact", offset: -60 },
];

export const navItems = allNavItems.filter(
  (item) => showAchievements || item.id !== "achievements"
);

export const skillCategories = [
  {
    title: "Languages",
    items: [
      { name: "Java", icon: FaJava },
      { name: "Javascript", icon: SiJavascript },
      { name: "MySQL", icon: SiMysql },
      { name: "Go", icon: SiGo },
    ],
  },
  {
    title: "Frameworks and Libraries",
    items: [
      { name: "React.js", icon: FaReact },
      { name: "Spring Framework", icon: SiSpring },
      { name: "Spring Boot", icon: SiSpringboot },
      { name: "Spring Jpa", icon: LuDatabase },
      { name: "Redis", icon: SiRedis },
      { name: "Kafka", icon: SiApachekafka },
    ],
  },
  {
    title: "Testing",
    items: [
      { name: "Selenium", icon: SiSelenium },
      { name: "Cucumber", icon: SiCucumber },
      { name: "BDD", icon: LuFlaskConical },
    ],
  },
  {
    title: "Other Skills",
    items: [
      { name: "Data Structures and Algorithms", icon: LuBinary },
      { name: "Problem-solving", icon: LuBrain },
      { name: "OOPs", icon: LuBoxes },
      { name: "LLD", icon: LuPuzzle },
      { name: "HLD", icon: LuNetwork },
      { name: "Agile methodology", icon: LuWorkflow },
      { name: "Git", icon: SiGit },
      { name: "Maven", icon: SiApachemaven },
      { name: "Linux", icon: FaLinux },
      { name: "AWS", icon: FaAws },
    ],
  },
];

export const experiences = [
  {
    role: "Development Engineer 2",
    company: "Comcast",
    logo: ComcastLogo,
    date: "Mar 2025 - Present",
    points: [
      "Took end-to-end ownership across multiple areas of Programmatic Management, independently owning 2–4 epics in each release and delivering the committed work on time.",
      "Delivered the Back-to-Back Logic feature and its advanced configuration, and enhanced OpenAPI endpoints along with several other key epics.",
      "Migrated endpoints and domain functionality from Partner to Programmatic Management and contributed toward Partner deprecation.",
      "Contributed to engineering initiatives and technical-debt improvements, including Redis/Valkey compatibility testing, database and schema changes, frontend and backend development, automated testing and regression coverage, and technical modernization.",
      "Took on increasing ownership of on-call responsibilities, handling production support more independently.",
    ],
  },
  {
    role: "Software Engineer",
    company: "ADP",
    logo: ADPLogo,
    date: "Feb 2023 - Mar 2025",
    points: [
      "Served as a Full-Stack Developer, responsible for developing web applications using various web frameworks and libraries.",
      "Utilized the Redux framework to effectively manage and process data, enhancing application scalability and maintainability.",
      "Collaborated with the Media Service team to design and develop RESTful APIs for file uploads using Multer middleware, and implemented functionalities for comprehensive file-related operations.",
      "Created and maintained detailed documentation for the API, including usage instructions and technical specifications.",
      "Automated test cases with various testing frameworks, significantly reducing the need for repetitive manual testing and streamlining the testing process. Leveraged technologies like Java, Selenium, JUnit, and Cucumber to achieve up to 80% faster test execution, minimize human error by approximately 90%, and accelerate feedback cycles. This automation improved test accuracy, facilitated consistent test data management, and enabled detailed reporting, leading to faster bug detection, resolution, and ultimately higher software quality and scalability.",
      "Mentored over 10 fresh graduates by leading and reviewing their capstone projects.",
    ],
  },
  {
    role: "Full Stack Java Developer Intern",
    company: "Cognizant",
    logo: CTSLogo,
    date: "Nov 2022 - Feb 2023",
    points: [
      "Designed and implemented RESTful APIs using the Spring Boot framework, facilitating seamless CRUD operations for multiple frontend applications.",
      "Developed reusable and scalable backend components with Spring Boot, ensuring efficient data processing and smooth integration with various databases and services.",
      "Worked independently and proactively, consistently delivering production-ready backend code with minimal guidance while adhering to best practices and industry standards.",
    ],
  },
];

export const achievements = [
  {
    title: "Ownership & Delivery",
    icon: LuTarget,
    points: [
      "Owned multiple priorities at once while maintaining delivery and quality.",
      "Approached work end-to-end rather than limiting myself to a single technical layer.",
      "Paid close attention to validations, edge cases, regression impact, and maintainability.",
    ],
  },
  {
    title: "Key Contributions",
    icon: LuRocket,
    points: [
      "Delivered complex features along with their advanced configuration.",
      "Migrated endpoints and domain functionality between services and contributed to service deprecation.",
      "Enhanced OpenAPI endpoints and delivered several other key epics.",
    ],
  },
  {
    title: "Engineering Initiatives",
    icon: LuWrench,
    points: [
      "Redis/Valkey compatibility testing.",
      "Database and schema changes across frontend and backend.",
      "Automated testing, regression coverage, and technical modernization.",
    ],
  },
  {
    title: "Collaboration & Growth",
    icon: LuTrendingUp,
    points: [
      "Collaborated across team boundaries and proactively clarified requirements and technical decisions.",
      "Gained hands-on exposure to React/TypeScript, Go, database design, API/OpenAPI development, service and domain migrations, automated testing, and CI/CD and environment troubleshooting.",
      "Building deeper system-level and architectural knowledge to independently own increasingly complex initiatives from design through delivery.",
    ],
  },
];
