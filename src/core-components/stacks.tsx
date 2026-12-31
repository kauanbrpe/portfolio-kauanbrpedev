import type { ComponentProps, FC } from "react";
import Section from "../components/section";
import Tag from "../components/tag";
import Text from "../components/text";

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
import { SiDotnet, SiExpress, SiFlask, SiGooglesheets, SiN8N, SiNextdotjs, SiPostgresql, SiPostman, SiRender, SiScalar, SiSqlite, SiSwagger, SiTypescript } from "react-icons/si";

interface Tech {
    name: string;
    icon: FC<ComponentProps<"svg">>;
}

interface Category {
    title: string;
    items: (Tech & { pair?: Tech })[];
}

/* Mesmas categorias e ordem do README do perfil no GitHub */
const STACK_CATEGORIES: Category[] = [
    {
        title: "Governança de TI",
        items: [
            { name: "ServiceNow", icon: ServiceNow },
            { name: "n8n", icon: SiN8N },
            { name: "Excel", icon: PiMicrosoftExcelLogoFill, pair: { name: "Google Sheets", icon: SiGooglesheets } },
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
            { name: "C#", icon: CSharp },
            { name: ".NET", icon: SiDotnet },
            { name: "Node.js", icon: FaNodeJs },
            { name: "Express", icon: SiExpress },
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
            { name: "Next.js", icon: SiNextdotjs },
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
        items: [
            { name: "Figma", icon: FaFigma },
            { name: "Fedora", icon: FaFedora },
            { name: "Windows", icon: FaWindows },
        ],
    },
];

export default function Stacks() {
    return (
        <Section id="stacks" title="Stacks">
            <div className="divide-y divide-line">
                {STACK_CATEGORIES.map(({ title, items }) => (
                    <div key={title} className="reveal grid gap-4 py-6 first:pt-0 last:pb-0 md:grid-cols-[15rem_1fr] md:gap-8">
                        <Text as="h3" variant="body-md" className="md:pt-1.5">{title}</Text>
                        <ul className="flex flex-wrap gap-2.5">
                            {items.map(({ name, icon, pair }) => (
                                <Tag key={name} icon={icon} pair={pair}>{name}</Tag>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
}
