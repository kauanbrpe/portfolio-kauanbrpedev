import imgKauanPequeno from "../assets/images/186141320_1210295672762325_3260778299289279910_n 1.png";
import kauanAfilhadas from "../assets/images/kauan-afilhadas.webp";
import kauanEdx from "../assets/images/kauan-edx.webp";
import capaMeteora from "../assets/images/meteora-20.webp";
import Album from "../components/album";
import Section from "../components/section";
import { useLanguage } from "../hooks/use-language";
import { calcularIdade } from "../utils/calcular-idade";

const LOST = {
    nome: "Lost, Linkin Park",
    trecho: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/57/db/81/57db8183-3c18-dbe8-6100-af3c5021337e/mzaf_17258584193971820752.plus.aac.p.m4a",
    pagina: "https://music.apple.com/br/album/lost/1668484895?i=1668488811",
};

const TEXTOS = {
    pt: {
        titulo: "Sobre Mim",
        paragrafos: [
            `Sou Kauan, tenho ${calcularIdade()} anos e sou do Recife. A computação me fascina desde pequeno e hoje é a minha profissão: sou Desenvolvedor ServiceNow na Extreme Digital Experience, onde comecei como estagiário. Atuo no time de sustentação, em projetos de SLO, CSM e ITSM.`,
            "Curso Análise e Desenvolvimento de Sistemas no Centro Universitário Tiradentes, pelo Programa Embarque Digital, uma parceria entre a Prefeitura do Recife e o Porto Digital.",
            "Durante o curso, participei de quatro projetos: fiz o design da LÍS, a programação do ControlDesk, a documentação do Tech Voz e a estrutura e o back-end do RomeuConnect, sistema de uma ONG do Recife.",
            "Fora do trabalho, sou padrinho da Ísis e da Maria Luiza, torcedor fanático do Náutico e fã de Linkin Park.",
        ],
        album: [
            { foto: { src: imgKauanPequeno, alt: "Kauan e o primo, crianças, ao lado do teclado do primeiro computador" }, titulo: "Quando é desde pequeno, eu tô falando sério.", detalhe: "Essa foto sou eu e meu primo, mexendo no meu primeiro computador, com 8 anos de idade, só usava para jogar." },
            { foto: { src: kauanEdx, alt: "Kauan de fone, em frente ao notebook e a um monitor de trabalho", inteira: true }, titulo: "O computador virou profissão.", detalhe: "Esse sou eu trabalhando com ServiceNow na EDX." },
            { foto: { src: kauanAfilhadas, alt: "Kauan abraçado com as duas afilhadas no banco da igreja", inteira: true }, titulo: "Padrinho em dose dupla.", detalhe: "Eu com a Ísis e a Maria Luiza, minhas afilhadas." },
            { musica: { ...LOST, capa: { src: capaMeteora, alt: "Capa do disco Meteora 20, do Linkin Park" } }, titulo: "Minha favorita do Linkin Park.", detalhe: "Lost fala de quem se sente preso às lembranças que doem e perdido na própria confusão." },
        ],
    },
    en: {
        titulo: "About Me",
        paragrafos: [
            `I'm Kauan, I'm ${calcularIdade()} years old and I'm from Recife, Brazil. Computers have fascinated me since I was little, and today they are my profession: I'm a ServiceNow Developer at Extreme Digital Experience, where I started as an intern. I work on the support team, on SLO, CSM and ITSM projects.`,
            "I study Systems Analysis and Development at Centro Universitário Tiradentes through Embarque Digital, a program run by the City of Recife in partnership with Porto Digital.",
            "Along the way, I have taken part in four projects: I did the design of LÍS, the programming of ControlDesk, the documentation of Tech Voz, and the structure and back end of RomeuConnect, a system for a nonprofit in Recife.",
            "Outside of work, I'm godfather to Ísis and Maria Luiza, a die-hard Náutico supporter and a Linkin Park fan.",
        ],
        album: [
            { foto: { src: imgKauanPequeno, alt: "Kauan and his cousin as children, next to the keyboard of his first computer" }, titulo: "When I say since I was little, I mean it.", detalhe: "That's me and my cousin on my first computer, when I was 8. I only used it to play games." },
            { foto: { src: kauanEdx, alt: "Kauan wearing headphones, in front of a laptop and a work monitor", inteira: true }, titulo: "The computer became my job.", detalhe: "That's me working with ServiceNow at EDX." },
            { foto: { src: kauanAfilhadas, alt: "Kauan hugging his two goddaughters on a church pew", inteira: true }, titulo: "Godfather times two.", detalhe: "Me with Ísis and Maria Luiza, my goddaughters." },
            { musica: { ...LOST, capa: { src: capaMeteora, alt: "Cover of Meteora 20 by Linkin Park" } }, titulo: "My favorite Linkin Park song.", detalhe: "Lost is about feeling trapped in painful memories and lost in your own confusion." },
        ],
    },
    es: {
        titulo: "Sobre mí",
        paragrafos: [
            `Soy Kauan, tengo ${calcularIdade()} años y soy de Recife, Brasil. La computación me fascina desde pequeño y hoy es mi profesión: soy Desarrollador ServiceNow en Extreme Digital Experience, donde empecé como practicante. Trabajo en el equipo de soporte, en proyectos de SLO, CSM e ITSM.`,
            "Estudio Análisis y Desarrollo de Sistemas en el Centro Universitário Tiradentes a través de Embarque Digital, un programa de la Alcaldía de Recife en alianza con Porto Digital.",
            "Durante la carrera participé en cuatro proyectos: hice el diseño de LÍS, la programación de ControlDesk, la documentación de Tech Voz y la estructura y el back-end de RomeuConnect, el sistema de una ONG de Recife.",
            "Fuera del trabajo, soy padrino de Ísis y de Maria Luiza, hincha apasionado del Náutico y fan de Linkin Park.",
        ],
        album: [
            { foto: { src: imgKauanPequeno, alt: "Kauan y su primo, de niños, junto al teclado de su primera computadora" }, titulo: "Cuando digo que desde pequeño, hablo en serio.", detalhe: "En esta foto estamos mi primo y yo en mi primera computadora, cuando tenía 8 años. Solo la usaba para jugar." },
            { foto: { src: kauanEdx, alt: "Kauan con audífonos, frente a la laptop y un monitor de trabajo", inteira: true }, titulo: "La computadora se volvió mi profesión.", detalhe: "Ese soy yo trabajando con ServiceNow en EDX." },
            { foto: { src: kauanAfilhadas, alt: "Kauan abrazado a sus dos ahijadas en la banca de la iglesia", inteira: true }, titulo: "Padrino por partida doble.", detalhe: "Yo con Ísis y Maria Luiza, mis ahijadas." },
            { musica: { ...LOST, capa: { src: capaMeteora, alt: "Portada del disco Meteora 20, de Linkin Park" } }, titulo: "Mi favorita de Linkin Park.", detalhe: "Lost habla de quien se siente atrapado en los recuerdos que duelen y perdido en su propia confusión." },
        ],
    },
};

export default function About() {
    const t = TEXTOS[useLanguage().language];

    return (
        <Section id="sobremim" title={t.titulo}>
            {/* Lado a lado, o texto começa no topo da foto e termina no fim da descrição dela */}
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
                <div className="flex flex-col justify-between gap-5 text-base leading-relaxed md:text-lg lg:-mt-1.5">
                    {t.paragrafos.map((texto) => <p key={texto}>{texto}</p>)}
                </div>

                <Album itens={t.album} />
            </div>
        </Section>
    );
}
