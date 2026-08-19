import Button from "../components/button";
import Text from "../components/text";

/* Governança de TI */
import PowerBi from "../assets/icons/powerbi-svgrepo-com.svg?react";
import ServiceNow from "../assets/icons/ServiceNow_idGUxIPT8-_0.svg?react";
import { SiGooglesheets, SiN8N } from "react-icons/si";

/* Nuvem e DevOps */
import { FaAws, FaDocker } from "react-icons/fa";
import { IoLogoVercel } from "react-icons/io5";
import { SiRender } from "react-icons/si";

/* Back-end */
import CSharp from "../assets/icons/icons8-c-sharp-logo.svg?react";
import { FaJava, FaNodeJs, FaPython } from "react-icons/fa";
import { SiDotnet, SiExpress, SiFlask } from "react-icons/si";

/* Front-end */
import { FaBootstrap, FaHtml5, FaReact } from "react-icons/fa";
import { FaAngular } from "react-icons/fa6";
import { IoLogoCss3, IoLogoJavascript } from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiTypescript } from "react-icons/si";

/* Banco de Dados */
import { BiLogoMongodb } from "react-icons/bi";
import { DiMsqlServer } from "react-icons/di";
import { GrMysql } from "react-icons/gr";
import { SiPostgresql, SiSqlite } from "react-icons/si";

/* APIs e Versionamento */
import { FaGitAlt } from "react-icons/fa6";
import { SiPostman, SiScalar, SiSwagger } from "react-icons/si";

/* Design e SO */
import { FaFigma, FaUbuntu } from "react-icons/fa";
import { SiLinuxmint } from "react-icons/si";

const STACK_CATEGORIES = [
  {
    title: "Governança de TI",
    highlight: true,
    items: [
      { name: "ServiceNow", icon: ServiceNow },
      { name: "N8N", icon: SiN8N },
      { name: "Excel", icon: SiGooglesheets },
      { name: "Power BI", icon: PowerBi },
    ],
  },
  {
    title: "Nuvem e DevOps",
    items: [
      { name: "Docker", icon: FaDocker },
      { name: "Amazon Web Services", icon: FaAws },
      { name: "Vercel", icon: IoLogoVercel },
      { name: "Render", icon: SiRender },
    ],
  },
  {
    title: "Back-end",
    items: [
      { name: "Java", icon: FaJava },
      { name: "Python", icon: FaPython },
      { name: "Flask", icon: SiFlask },
      { name: "C Sharp", icon: CSharp },
      { name: "DotNet", icon: SiDotnet },
      { name: "Node.js", icon: FaNodeJs },
      { name: "ExpressJS", icon: SiExpress },
    ],
  },
  {
    title: "Front-end",
    items: [
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: IoLogoCss3 },
      { name: "Tailwind CSS", icon: RiTailwindCssFill },
      { name: "Bootstrap", icon: FaBootstrap },
      { name: "JavaScript", icon: IoLogoJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React.js", icon: FaReact },
      { name: "AngularJS", icon: FaAngular },
    ],
  },
  {
    title: "Banco de Dados",
    items: [
      { name: "MySQL", icon: GrMysql },
      { name: "SQL Server", icon: DiMsqlServer },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "SQLite", icon: SiSqlite },
      { name: "MongoDB", icon: BiLogoMongodb },
    ],
  },
  {
    title: "APIs e Versionamento",
    items: [
      { name: "Git", icon: FaGitAlt },
      { name: "Swagger", icon: SiSwagger },
      { name: "Scalar", icon: SiScalar },
      { name: "Postman", icon: SiPostman },
    ],
  },
  {
    title: "Design e SO",
    fullWidth: true,
    items: [
      { name: "Figma", icon: FaFigma },
      { name: "Linux Mint", icon: SiLinuxmint },
      { name: "Ubuntu", icon: FaUbuntu },
    ],
  },
];

export default function Stacks() {
  return (
    <section id="stacks" className="bg-black-initial py-12 text-white">
      <div className="mx-auto max-w-5xl px-6">
        <Text
          as="h2"
          variant="body-bold-title-pages"
          className="mb-12 text-center text-2xl md:text-4xl"
        >
          Stacks
        </Text>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
          {STACK_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className={`flex flex-col space-y-3 ${
                category.fullWidth
                  ? "sm:col-span-2 items-center"
                  : "items-center md:items-start"
              }`}
            >
              <Text
                variant="body-stacks"
                className={`border-l-4 pl-3 font-semibold ${
                  category.highlight
                    ? "border-l-green-500 text-green-400"
                    : "border-l-white"
                }`}
              >
                {category.title}
              </Text>

              <div
                className={`flex flex-wrap gap-3 ${
                  category.fullWidth
                    ? "justify-center"
                    : "justify-center md:justify-start"
                }`}
              >
                {category.items.map((tech) => (
                  <Button key={tech.name} variant="secondary" icon={tech.icon}>
                    {tech.name}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
