import type { ComponentProps, FC } from "react";
import type { Translated } from "../hooks/use-language";

/* Sem ícone oficial no react-icons */
import CSharp from "../assets/icons/icons8-c-sharp-logo.svg?react";
import PowerBi from "../assets/icons/powerbi-svgrepo-com.svg?react";
import ServiceNow from "../assets/icons/ServiceNow_idGUxIPT8-_0.svg?react";

import { BiLogoMongodb } from "react-icons/bi";
import { DiMsqlServer } from "react-icons/di";
import { FaAngular, FaAws, FaBootstrap, FaDocker, FaFedora, FaFigma, FaGitAlt, FaHtml5, FaJava, FaNodeJs, FaPython, FaReact, FaWindows } from "react-icons/fa";
import { GrMysql } from "react-icons/gr";
import { IoLogoCss3, IoLogoJavascript, IoLogoVercel } from "react-icons/io5";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiDotnet, SiExpress, SiFlask, SiN8N, SiNextdotjs, SiPostgresql, SiPostman, SiRender, SiScalar, SiSqlite, SiSwagger, SiTypescript } from "react-icons/si";

interface Category {
    title: Translated<string>;
    items: { name: string; icon: FC<ComponentProps<"svg">> }[];
}

/* Usadas na seção Stacks e no currículo. Mesmas categorias e ordem do README do perfil no GitHub */
export const STACK_CATEGORIES: Category[] = [
    {
        title: { pt: "Governança de TI", en: "IT Governance", es: "Gobierno de TI" },
        items: [
            { name: "ServiceNow", icon: ServiceNow },
            { name: "n8n", icon: SiN8N },
            { name: "Excel", icon: PiMicrosoftExcelLogoFill },
            { name: "Power BI", icon: PowerBi },
        ],
    },
    {
        title: { pt: "Nuvem e DevOps", en: "Cloud and DevOps", es: "Nube y DevOps" },
        items: [
            { name: "Docker", icon: FaDocker },
            { name: "Amazon Web Services", icon: FaAws },
            { name: "Vercel", icon: IoLogoVercel },
            { name: "Render", icon: SiRender },
        ],
    },
    {
        title: { pt: "Back-end", en: "Back-end", es: "Back-end" },
        items: [
            { name: "Java", icon: FaJava },
            { name: "Python", icon: FaPython },
            { name: "Flask", icon: SiFlask },
            { name: "C#", icon: CSharp },
            { name: ".NET", icon: SiDotnet },
            { name: "Node.js", icon: FaNodeJs },
            { name: "Express", icon: SiExpress },
        ],
    },
    {
        title: { pt: "Front-end", en: "Front-end", es: "Front-end" },
        items: [
            { name: "HTML5", icon: FaHtml5 },
            { name: "CSS3", icon: IoLogoCss3 },
            { name: "Tailwind CSS", icon: RiTailwindCssFill },
            { name: "Bootstrap", icon: FaBootstrap },
            { name: "JavaScript", icon: IoLogoJavascript },
            { name: "TypeScript", icon: SiTypescript },
            { name: "React.js", icon: FaReact },
            { name: "Next.js", icon: SiNextdotjs },
            { name: "AngularJS", icon: FaAngular },
        ],
    },
    {
        title: { pt: "Banco de Dados", en: "Databases", es: "Bases de datos" },
        items: [
            { name: "MySQL", icon: GrMysql },
            { name: "SQL Server", icon: DiMsqlServer },
            { name: "PostgreSQL", icon: SiPostgresql },
            { name: "SQLite", icon: SiSqlite },
            { name: "MongoDB", icon: BiLogoMongodb },
        ],
    },
    {
        title: { pt: "APIs e Versionamento", en: "APIs and Version Control", es: "APIs y control de versiones" },
        items: [
            { name: "Git", icon: FaGitAlt },
            { name: "Swagger", icon: SiSwagger },
            { name: "Scalar", icon: SiScalar },
            { name: "Postman", icon: SiPostman },
        ],
    },
    {
        title: { pt: "Design e SO", en: "Design and OS", es: "Diseño y SO" },
        items: [
            { name: "Figma", icon: FaFigma },
            { name: "Fedora", icon: FaFedora },
            { name: "Windows", icon: FaWindows },
        ],
    },
];
