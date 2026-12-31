import apresentacao from "../assets/images/techvoz-apresentacao.webp";
import grupo from "../assets/images/techvoz-grupo.webp";
import notebook from "../assets/images/techvoz-notebook.webp";
import logo from "../assets/images/nossa-voz-logo.webp";
import type { Apresentacao } from "./apresentacoes";

const EQUIPE = "Américo Pereira da Cruz Neto, Daniel Cordeiro da Silva Correia, Dayanne Thaís da Silva e Souza, Gustavo Rufino Barros, Jefferson Cláudio Veiga, Kauan Henrique Silva de Lima, Lucas Antônio da Silva, Lucas Ferreira Barbosa";

/** Nenhuma foto mostra o rosto das crianças: os que apareciam foram borrados. */
const FOTOS = {
    grupo: { src: grupo, largura: 1120, altura: 840 },
    apresentacao: { src: apresentacao, largura: 896, altura: 672 },
    notebook: { src: notebook, largura: 896, altura: 672 },
};

const NOSSA_VOZ = { nome: "nossavozemacao.blogspot.com", url: "https://nossavozemacao.blogspot.com/" };
const ONU = { nome: "news.un.org", url: "https://news.un.org/pt/story/2026/01/1852099" };

export const TECHVOZ: Apresentacao = {
    nome: "Tech Voz",
    fonte: "Carlito:ital,wght@0,400;0,700;1,700",
    ilustracao: { src: logo, largura: 866, altura: 354, painel: true },
    conteudo: {
        pt: {
            subtitulo: "Conectando lógica e futuro",
            ficha: [
                { nome: "Estudantes", texto: EQUIPE },
                { nome: "Orientador", texto: "André Brendel de Lemos Vasconcelos" },
                { nome: "Disciplina", texto: "Experiência Extensionista I, Centro Universitário Tiradentes de Pernambuco" },
                { nome: "Minha parte", texto: "documentação e arquivos do projeto, com o registro de cada visita à ONG" },
            ],
            slides: [
                {
                    titulo: "Justificativa",
                    imagem: { ...FOTOS.grupo, alt: "Adultos e crianças da ONG Nossa Voz reunidos em frente a um muro pintado com um sol sorridente; os rostos das crianças estão borrados", credito: "Reprodução" },
                    texto: ["Oficinas digitais interativas, focadas no ensino de tecnologia fundamental para as crianças da ONG Nossa Voz."],
                    itens: [
                        { nome: "Problema constatado", texto: "faltam recursos educacionais digitais na comunidade, e a grande maioria das crianças não tem computador em casa (apenas 3 tinham)." },
                        { nome: "Motivação", texto: "a necessidade urgente de promover a inclusão digital e combater as desigualdades socioeconômicas históricas da região." },
                        { nome: "Relevância", texto: "aproximar esse público das novas oportunidades profissionais que surgem na área de Tecnologia da Informação (TI)." },
                    ],
                },
                { titulo: "Objetivo geral", texto: ["Democratizar o acesso ao conhecimento tecnológico para crianças de 8 a 10 anos em situação de vulnerabilidade social."] },
                {
                    titulo: "Método",
                    imagem: { ...FOTOS.apresentacao, alt: "Crianças sentadas em volta de uma mesa assistem à apresentação dos estudantes no pátio da ONG Nossa Voz, em Sítio Novo, Olinda", credito: "Reprodução" },
                    blocos: [
                        { titulo: "Aprendizagem Baseada em Projetos (ABP)", texto: "Metodologia que coloca o aluno no centro do processo de ensino." },
                        { titulo: "Projetos práticos", texto: "Apresentação de códigos, jogos e projetos com Arduino." },
                    ],
                },
                {
                    titulo: "Resultados",
                    imagem: { ...FOTOS.notebook, alt: "Dois estudantes mostram a experiência no notebook para um grupo de crianças, vistas de costas", credito: "Reprodução" },
                    blocos: [
                        { titulo: "Experiência", texto: "O projeto teve pleno êxito e superou as expectativas de adesão. As crianças venceram as dificuldades iniciais com um engajamento exemplar nas dinâmicas, como a programação do semáforo em Arduino." },
                        { titulo: "Comunidade", texto: "Fomos recebidos com acolhimento generoso e criamos um vínculo rápido de confiança. O entusiasmo e a curiosidade foram tão genuínos que as próprias crianças pediram mais aulas práticas." },
                        { titulo: "Estudantes", texto: "A vivência prática humanizou a formação acadêmica do grupo e consolidou o compromisso social da universidade com a comunidade." },
                    ],
                },
                {
                    titulo: "Referências",
                    blocos: [
                        { titulo: "O computador na sociedade do conhecimento", texto: "Livro de J. A. Valente. Campinas: UNICAMP/NIED, 1999." },
                        { titulo: "Nossa Voz em Ação", texto: "Blog da Associação Nossa Voz. Olinda, 2019.", fonte: NOSSA_VOZ },
                        { titulo: "Eliminar lacunas digitais pode criar empregos e reduzir a pobreza", texto: "Notícia da ONU, 2026.", fonte: ONU },
                    ],
                },
            ],
            fim: { titulo: "Obrigado!", texto: "A lógica de hoje abre caminho para o futuro dessas crianças." },
        },
        en: {
            subtitulo: "Connecting logic and the future",
            ficha: [
                { nome: "Students", texto: EQUIPE },
                { nome: "Advisor", texto: "André Brendel de Lemos Vasconcelos" },
                { nome: "Course", texto: "Community Outreach Project I, Centro Universitário Tiradentes de Pernambuco" },
                { nome: "My role", texto: "project documentation and files, recording every visit to the NGO" },
            ],
            slides: [
                {
                    titulo: "Background",
                    imagem: { ...FOTOS.grupo, alt: "Adults and children from the NGO Nossa Voz gathered in front of a wall painted with a smiling sun; the children's faces are blurred", credito: "Reproduction" },
                    texto: ["Interactive digital workshops focused on teaching basic technology to the children supported by the NGO Nossa Voz."],
                    itens: [
                        { nome: "Problem", texto: "the community lacks digital learning resources, and the vast majority of the children have no computer at home (only 3 did)." },
                        { nome: "Motivation", texto: "the urgent need to promote digital inclusion and fight the region's long-standing social and economic inequalities." },
                        { nome: "Relevance", texto: "bringing these children closer to the new career opportunities emerging in Information Technology (IT)." },
                    ],
                },
                { titulo: "Main goal", texto: ["To make technology knowledge accessible to children aged 8 to 10 in situations of social vulnerability."] },
                {
                    titulo: "Method",
                    imagem: { ...FOTOS.apresentacao, alt: "Children sitting around a table watch the students' presentation in the courtyard of the NGO Nossa Voz, in Sítio Novo, Olinda", credito: "Reproduction" },
                    blocos: [
                        { titulo: "Project-Based Learning (PBL)", texto: "A methodology that puts the student at the center of the learning process." },
                        { titulo: "Hands-on projects", texto: "Presentation of code, games and Arduino projects." },
                    ],
                },
                {
                    titulo: "Results",
                    imagem: { ...FOTOS.notebook, alt: "Two students show the activity on a laptop to a group of children, seen from behind", credito: "Reproduction" },
                    blocos: [
                        { titulo: "Experience", texto: "The project was a complete success and exceeded participation expectations. The children overcame their initial difficulties with outstanding engagement in the activities, such as programming a traffic light with Arduino." },
                        { titulo: "Community", texto: "We were warmly welcomed and quickly built a bond of trust. The enthusiasm and curiosity were so genuine that the children themselves asked for more hands-on classes." },
                        { titulo: "Students", texto: "The hands-on experience made our academic training more human and strengthened the university's social commitment to the community." },
                    ],
                },
                {
                    titulo: "References",
                    blocos: [
                        { titulo: "O computador na sociedade do conhecimento", texto: "Book by J. A. Valente, in Portuguese. Campinas: UNICAMP/NIED, 1999." },
                        { titulo: "Nossa Voz em Ação", texto: "Associação Nossa Voz blog, in Portuguese. Olinda, 2019.", fonte: NOSSA_VOZ },
                        { titulo: "Eliminar lacunas digitais pode criar empregos e reduzir a pobreza", texto: "UN News story, in Portuguese, 2026.", fonte: ONU },
                    ],
                },
            ],
            fim: { titulo: "Thank you!", texto: "Today's logic opens the way to these children's future." },
        },
        es: {
            subtitulo: "Conectando la lógica y el futuro",
            ficha: [
                { nome: "Estudiantes", texto: EQUIPE },
                { nome: "Asesor", texto: "André Brendel de Lemos Vasconcelos" },
                { nome: "Asignatura", texto: "Experiencia de Extensión Universitaria I, Centro Universitário Tiradentes de Pernambuco" },
                { nome: "Mi parte", texto: "documentación y archivos del proyecto, con el registro de cada visita a la ONG" },
            ],
            slides: [
                {
                    titulo: "Justificación",
                    imagem: { ...FOTOS.grupo, alt: "Adultos y niños de la ONG Nossa Voz reunidos frente a un muro pintado con un sol sonriente; los rostros de los niños están difuminados", credito: "Reproducción" },
                    texto: ["Talleres digitales interactivos, enfocados en la enseñanza de tecnología básica a los niños de la ONG Nossa Voz."],
                    itens: [
                        { nome: "Problema detectado", texto: "faltan recursos educativos digitales en la comunidad y la gran mayoría de los niños no tiene computadora en casa (solo 3 tenían)." },
                        { nome: "Motivación", texto: "la necesidad urgente de promover la inclusión digital y combatir las desigualdades socioeconómicas históricas de la región." },
                        { nome: "Relevancia", texto: "acercar a estos niños a las nuevas oportunidades profesionales que surgen en el área de Tecnologías de la Información (TI)." },
                    ],
                },
                { titulo: "Objetivo general", texto: ["Democratizar el acceso al conocimiento tecnológico para niños de 8 a 10 años en situación de vulnerabilidad social."] },
                {
                    titulo: "Método",
                    imagem: { ...FOTOS.apresentacao, alt: "Niños sentados alrededor de una mesa ven la presentación de los estudiantes en el patio de la ONG Nossa Voz, en Sítio Novo, Olinda", credito: "Reproducción" },
                    blocos: [
                        { titulo: "Aprendizaje Basado en Proyectos (ABP)", texto: "Metodología que pone al alumno en el centro del proceso de enseñanza." },
                        { titulo: "Proyectos prácticos", texto: "Presentación de códigos, juegos y proyectos con Arduino." },
                    ],
                },
                {
                    titulo: "Resultados",
                    imagem: { ...FOTOS.notebook, alt: "Dos estudiantes muestran la experiencia en la laptop a un grupo de niños, vistos de espaldas", credito: "Reproducción" },
                    blocos: [
                        { titulo: "Experiencia", texto: "El proyecto fue todo un éxito y superó las expectativas de participación. Los niños vencieron las dificultades iniciales con una participación ejemplar en las dinámicas, como la programación del semáforo en Arduino." },
                        { titulo: "Comunidad", texto: "Nos recibieron con generosidad y creamos rápidamente un vínculo de confianza. El entusiasmo y la curiosidad fueron tan genuinos que los propios niños pidieron más clases prácticas." },
                        { titulo: "Estudiantes", texto: "La vivencia práctica humanizó la formación académica del grupo y consolidó el compromiso social de la universidad con la comunidad." },
                    ],
                },
                {
                    titulo: "Referencias",
                    blocos: [
                        { titulo: "O computador na sociedade do conhecimento", texto: "Libro de J. A. Valente, en portugués. Campinas: UNICAMP/NIED, 1999." },
                        { titulo: "Nossa Voz em Ação", texto: "Blog de la Associação Nossa Voz, en portugués. Olinda, 2019.", fonte: NOSSA_VOZ },
                        { titulo: "Eliminar lacunas digitais pode criar empregos e reduzir a pobreza", texto: "Noticia de la ONU, en portugués, 2026.", fonte: ONU },
                    ],
                },
            ],
            fim: { titulo: "¡Gracias!", texto: "La lógica de hoy abre camino al futuro de estos niños." },
        },
    },
};
