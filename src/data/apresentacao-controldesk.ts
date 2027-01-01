import logo from "../assets/images/Imagem do WhatsApp de 2025-11-26 à(s) 13.47.51_b063add1-depositphotos-bgremover (1).png";
import arthur from "../assets/images/controldesk-arthur.webp";
import edmilson from "../assets/images/controldesk-edmilson.webp";
import fluxo from "../assets/images/controldesk-fluxo.webp";
import formulario from "../assets/images/controldesk-formulario.webp";
import hugo from "../assets/images/controldesk-hugo.webp";
import kauan from "../assets/images/controldesk-kauan.webp";
import lucasMatheus from "../assets/images/controldesk-lucas-matheus.webp";
import lucasSilva from "../assets/images/controldesk-lucas-silva.webp";
import jose from "../assets/images/controldesk-persona.webp";
import registro from "../assets/images/controldesk-registro.webp";
import type { Apresentacao } from "./apresentacoes";

const EQUIPE = "Arthur Correia Santos, Edmilson Ronaldy Eleuterio dos Santos de Souza, Hugo Henrique da Silva Santos, Kauan Henrique Silva de Lima, Lucas Antônio da Silva, Lucas Matheus de Lima Borba";

/** Na ordem do slide. */
const SQUAD = {
    titulo: "Squad 3",
    pessoas: [
        { nome: "Kauan Lima", foto: kauan },
        { nome: "Arthur Santos", foto: arthur },
        { nome: "Lucas Silva", foto: lucasSilva },
        { nome: "Edmilson Souza", foto: edmilson },
        { nome: "Hugo Santos", foto: hugo },
        { nome: "Lucas Borba", foto: lucasMatheus },
    ],
};

const FOTOS = {
    formulario: { src: formulario, largura: 680, altura: 391 },
    fluxo: { src: fluxo, largura: 292, altura: 409 },
    registro: { src: registro, largura: 1261, altura: 332 },
};

export const CONTROLDESK: Apresentacao = {
    nome: "ControlDesk",
    fonte: "League+Spartan:wght@700&family=Roboto:ital,wght@0,400;0,500;0,700;1,600",
    ilustracao: { src: logo, largura: 753, altura: 377, painel: true },
    conteudo: {
        pt: {
            subtitulo: "Requisição de equipamentos de TI na ServiceNow",
            ficha: [
                { nome: "Squad 3", texto: EQUIPE },
                { nome: "Programa", texto: "RiseUp 2025.2, Residência Tecnológica do Porto Digital, com a EDX e o Centro Universitário Tiradentes" },
                { nome: "Minha parte", texto: "toda a programação: tabelas, Record Producers e fluxos no Flow Designer" },
            ],
            slides: [
                {
                    titulo: "Problemática",
                    texto: ["A solicitação de equipamentos de TI garante que colaboradores tenham os recursos de que precisam para trabalhar com eficiência. Quando esse controle é manual, surgem desafios que comprometem a agilidade, a transparência e a confiabilidade das aprovações."],
                    itens: [
                        { nome: "Processo manual", texto: "as solicitações são registradas e acompanhadas sem sistemas automatizados." },
                        { nome: "Falta de rastreabilidade", texto: "não há histórico consolidado das demandas, o que dificulta o acompanhamento e a análise." },
                        { nome: "Atrasos nas aprovações", texto: "a ausência de um fluxo estruturado gera gargalos e aumenta o tempo de resposta." },
                        { nome: "Risco de falhas", texto: "maior probabilidade de erros humanos, perda de informações e inconsistências nos registros." },
                        { nome: "Impacto organizacional", texto: "colaboradores ficam sem os recursos no prazo, o que afeta a eficiência e a satisfação interna." },
                    ],
                },
                {
                    titulo: "Persona",
                    blocos: [{
                        foto: jose,
                        titulo: "José Henrique",
                        texto: "27 anos, trabalha em uma empresa de TI no Recife e está em busca de melhora na área.",
                        itens: ["Dor: a demora quando solicita um equipamento de TI, que gera descontentamento", "Objetivo: conseguir o equipamento mais rápido e melhorar sua proatividade no trabalho", "Solução: a automação da ServiceNow, que otimiza esse processo"],
                    }],
                },
                {
                    titulo: "Solução",
                    blocos: [{ titulo: "Reduzir o tempo de espera do equipamento" }, { titulo: "Fluxo automático para a aprovação das solicitações" }, { titulo: "Melhorar a proatividade no trabalho" }],
                },
                {
                    titulo: "Jornada do usuário",
                    passos: ["Acessa o portal pelo Catálogo de Serviços e seleciona “Solicitação de Equipamentos de TI”", "Preenche o formulário para a solicitação do equipamento", "A solicitação fica em análise", "O gestor de TI analisa a solicitação"],
                    blocos: [
                        { titulo: "Se aprovada", texto: "O suporte de TI define como será o recebimento, o status é atualizado para finalizado e o funcionário recebe a notificação da aprovação." },
                        { titulo: "Se reprovada", texto: "O funcionário recebe a notificação de recusa, com o motivo, e o status é atualizado para finalizado." },
                    ],
                },
                {
                    titulo: "Requisitos do cliente",
                    blocos: [
                        { titulo: "Funcionário", itens: ["Interface simples e intuitiva para solicitar equipamentos", "Acompanhamento do status da solicitação em tempo real", "Notificações sobre aprovação ou entrega", "Histórico de solicitações anteriores", "Garantia de segurança e privacidade dos dados"] },
                        { titulo: "Suporte de TI", itens: ["Painel de controle com visão geral das solicitações", "Priorização automática por tipo de equipamento ou urgência", "Registro centralizado e rastreável", "Relatórios gerenciais e exportação de dados", "Controle de estoque e integração com sistemas internos"] },
                    ],
                },
                {
                    titulo: "Entregas para o cliente",
                    passos: ["Sistema automatizado com fluxo de aprovação digital", "Integração com sistemas internos", "Histórico rastreável de solicitações", "Formulário padronizado para solicitação de equipamentos", "Notificações automáticas por e-mail ou sistema", "Controle de acesso por perfil de usuário", "Treinamento e material de apoio para usuários"],
                },
                {
                    titulo: "Riscos e consequências",
                    tabela: {
                        colunas: ["Riscos", "Consequências"],
                        linhas: [
                            { nome: "Resistência dos usuários à nova plataforma", celulas: ["Baixa adesão e retorno ao processo manual"] },
                            { nome: "Integração mal configurada com sistemas existentes", celulas: ["Perda de dados ou interrupção de processos internos"] },
                            { nome: "Restrições de orçamento ou prazo", celulas: ["Atrasos na entrega e comprometimento da qualidade da solução"] },
                            { nome: "Falhas nos controles de acesso", celulas: ["Pessoas não autorizadas podem ver ou alterar informações confidenciais"] },
                            { nome: "Priorização de outros projetos pela instituição", celulas: ["Atrasos na implementação e conclusão do sistema"] },
                        ],
                    },
                },
                {
                    titulo: "Modelo Lean Canvas",
                    blocos: [
                        { titulo: "Problema", itens: ["Registros manuais e descentralizados", "Falta de rastreabilidade e histórico", "Retrabalho e atrasos na aprovação", "Pouca visibilidade de prazos, responsáveis e status"] },
                        { titulo: "Proposta de valor", itens: ["Centralizar e automatizar as solicitações", "Aprovação em etapas", "Histórico detalhado de cada solicitação", "Menos falhas humanas e retrabalho"] },
                        { titulo: "Vantagem competitiva", itens: ["Processo mais rápido e rastreável", "Histórico completo para auditoria", "Escalável para novas demandas e integrações"] },
                        { titulo: "Métricas-chave", itens: ["Tempo total do ciclo da solicitação", "Solicitações processadas automaticamente", "Redução de retrabalho e falhas manuais"] },
                        { titulo: "Segmento de clientes", itens: ["Setor de TI e Service Desk", "Colaboradores que solicitam equipamentos", "Gestores que aprovam as requisições", "Setor financeiro, quando a compra é necessária"] },
                        { titulo: "Benefícios da empresa", itens: ["Mais produtividade da TI", "Maior controle de ativos", "Transparência no fluxo", "Decisões mais assertivas"] },
                    ],
                },
                {
                    titulo: "Como era feito antes",
                    blocos: [{ titulo: "De forma manual" }, { titulo: "Com falta de rastreabilidade" }, { titulo: "Com retrabalho e atrasos" }],
                },
                {
                    titulo: "Como será feito agora",
                    imagem: { ...FOTOS.formulario, alt: "Formulário Solicitação de Requisição de Equipamento, com funcionário, tipo do equipamento, justificativa e observações", credito: "Aplicação" },
                    texto: ["O funcionário faz o pedido por um formulário padronizado: informa o tipo do equipamento, a justificativa e as observações."],
                },
                {
                    titulo: "Construção do MVP",
                    imagem: { ...FOTOS.fluxo, alt: "Fluxo no Flow Designer com atualização do registro, notificações, pedido de aprovação e os caminhos de solicitação rejeitada e aprovada", credito: "Flow Designer da ServiceNow" },
                    texto: [
                        "Quando uma requisição é criada, o fluxo atualiza o registro, avisa o funcionário e pede a aprovação.",
                        "Com a resposta, ele segue um de dois caminhos, rejeitada ou aprovada: atualiza a requisição e envia a notificação com o resultado.",
                    ],
                },
                {
                    titulo: "Formulário",
                    imagem: { ...FOTOS.registro, alt: "Registro de uma requisição com número, funcionário, tipo do equipamento, status, aprovador e datas", credito: "Aplicação" },
                    texto: ["Cada pedido vira um registro com número, status, quem aprovou e as datas de solicitação e de processamento. É isso que torna o histórico rastreável."],
                },
                {
                    titulo: "Implementações futuras",
                    passos: ["Auditoria automatizada com trilha de aprovação e movimentação dos equipamentos", "Canal de autoatendimento com chatbot para dúvidas e acompanhamento"],
                },
                SQUAD,
            ],
            fim: { titulo: "Agradecemos!", texto: "Do pedido à conclusão, tudo em um só lugar." },
        },
        en: {
            subtitulo: "IT equipment requests on ServiceNow",
            ficha: [
                { nome: "Squad 3", texto: EQUIPE },
                { nome: "Program", texto: "RiseUp 2025.2, Porto Digital Technology Residency, with EDX and Centro Universitário Tiradentes" },
                { nome: "My role", texto: "all of the development: tables, Record Producers and Flow Designer flows" },
            ],
            slides: [
                {
                    titulo: "Problem statement",
                    texto: ["Requesting IT equipment is how employees get the resources they need to work efficiently. When the process is manual, it creates challenges that undermine the speed, transparency and reliability of approvals."],
                    itens: [
                        { nome: "Manual process", texto: "requests are recorded and tracked without automated systems." },
                        { nome: "Lack of traceability", texto: "there is no consolidated request history, which makes tracking and analysis difficult." },
                        { nome: "Approval delays", texto: "without a structured flow, bottlenecks appear and response times increase." },
                        { nome: "Risk of errors", texto: "human error, lost information and inconsistent records are more likely." },
                        { nome: "Organizational impact", texto: "employees do not get resources on time, which affects efficiency and internal satisfaction." },
                    ],
                },
                {
                    titulo: "Persona",
                    blocos: [{
                        foto: jose,
                        titulo: "José Henrique",
                        texto: "27 years old, works at an IT company in Recife and wants to grow in the field.",
                        itens: ["Pain point: the long wait when requesting IT equipment, which causes frustration", "Goal: to get the equipment faster and be more proactive at work", "Solution: ServiceNow automation, which streamlines the process"],
                    }],
                },
                {
                    titulo: "Solution",
                    blocos: [{ titulo: "Reduce the waiting time for equipment" }, { titulo: "Automated flow for request approvals" }, { titulo: "Improve proactivity at work" }],
                },
                {
                    titulo: "User journey",
                    passos: ["Opens the portal through the Service Catalog and selects “IT Equipment Request”", "Fills in the equipment request form", "The request goes under review", "The IT manager reviews the request"],
                    blocos: [
                        { titulo: "If approved", texto: "IT support decides how the equipment will be delivered, the status is updated to completed and the employee is notified of the approval." },
                        { titulo: "If rejected", texto: "The employee is notified of the rejection, including the reason, and the status is updated to completed." },
                    ],
                },
                {
                    titulo: "Client requirements",
                    blocos: [
                        { titulo: "Employee", itens: ["Simple, intuitive interface for requesting equipment", "Real-time request status tracking", "Notifications about approval or delivery", "History of previous requests", "Data security and privacy"] },
                        { titulo: "IT support", itens: ["Dashboard with an overview of requests", "Automatic prioritization by equipment type or urgency", "Centralized, traceable records", "Management reports and data export", "Inventory control and integration with internal systems"] },
                    ],
                },
                {
                    titulo: "Client deliverables",
                    passos: ["Automated system with a digital approval flow", "Integration with internal systems", "Traceable request history", "Standardized equipment request form", "Automatic notifications by email or in the system", "Access control by user profile", "Training and support materials for users"],
                },
                {
                    titulo: "Risks and consequences",
                    tabela: {
                        colunas: ["Risks", "Consequences"],
                        linhas: [
                            { nome: "User resistance to the new platform", celulas: ["Low adoption and a return to the manual process"] },
                            { nome: "Poorly configured integration with existing systems", celulas: ["Data loss or disruption of internal processes"] },
                            { nome: "Budget or time constraints", celulas: ["Delivery delays and lower solution quality"] },
                            { nome: "Access control failures", celulas: ["Unauthorized people may view or change confidential information"] },
                            { nome: "Other projects being prioritized by the institution", celulas: ["Delays in implementing and completing the system"] },
                        ],
                    },
                },
                {
                    titulo: "Lean Canvas",
                    blocos: [
                        { titulo: "Problem", itens: ["Manual, decentralized records", "Lack of traceability and history", "Rework and approval delays", "Little visibility of deadlines, owners and status"] },
                        { titulo: "Value proposition", itens: ["Centralized, automated requests", "Multi-step approval", "Detailed history of each request", "Fewer human errors and less rework"] },
                        { titulo: "Competitive advantage", itens: ["Faster, traceable process", "Complete history for audits", "Scalable for new demands and integrations"] },
                        { titulo: "Key metrics", itens: ["Total request cycle time", "Requests processed automatically", "Reduction in rework and manual errors"] },
                        { titulo: "Customer segments", itens: ["IT department and Service Desk", "Employees who request equipment", "Managers who approve requests", "Finance department, when a purchase is needed"] },
                        { titulo: "Company benefits", itens: ["Higher IT productivity", "Better asset control", "Transparent request flow", "Better-informed decisions"] },
                    ],
                },
                {
                    titulo: "How it was done before",
                    blocos: [{ titulo: "Manually" }, { titulo: "With no traceability" }, { titulo: "With rework and delays" }],
                },
                {
                    titulo: "How it will be done now",
                    imagem: { ...FOTOS.formulario, alt: "Equipment request form with employee, equipment type, justification and notes", credito: "Application (screen in Portuguese)" },
                    texto: ["Employees make requests through a standardized form, providing the equipment type, the justification and any notes."],
                },
                {
                    titulo: "Building the MVP",
                    imagem: { ...FOTOS.fluxo, alt: "Flow Designer flow with record updates, notifications, an approval request and the rejected and approved paths", credito: "ServiceNow Flow Designer" },
                    texto: [
                        "When a request is created, the flow updates the record, notifies the employee and asks for approval.",
                        "Depending on the answer, it follows one of two paths, rejected or approved: it updates the request and sends a notification with the result.",
                    ],
                },
                {
                    titulo: "Form",
                    imagem: { ...FOTOS.registro, alt: "Request record with number, employee, equipment type, status, approver and dates", credito: "Application (screen in Portuguese)" },
                    texto: ["Each request becomes a record with a number, a status, the approver, and the request and processing dates. That is what makes the history traceable."],
                },
                {
                    titulo: "Future improvements",
                    passos: ["Automated auditing with an approval trail and equipment movements", "Self-service channel with a chatbot for questions and tracking"],
                },
                SQUAD,
            ],
            fim: { titulo: "Thank you!", texto: "From request to completion, all in one place." },
        },
        es: {
            subtitulo: "Solicitud de equipos de TI en ServiceNow",
            ficha: [
                { nome: "Squad 3", texto: EQUIPE },
                { nome: "Programa", texto: "RiseUp 2025.2, Residencia Tecnológica de Porto Digital, con EDX y el Centro Universitário Tiradentes" },
                { nome: "Mi parte", texto: "toda la programación: tablas, Record Producers y flujos en Flow Designer" },
            ],
            slides: [
                {
                    titulo: "Problemática",
                    texto: ["La solicitud de equipos de TI garantiza que los colaboradores tengan los recursos que necesitan para trabajar con eficiencia. Cuando ese control es manual, surgen desafíos que comprometen la agilidad, la transparencia y la confiabilidad de las aprobaciones."],
                    itens: [
                        { nome: "Proceso manual", texto: "las solicitudes se registran y se siguen sin sistemas automatizados." },
                        { nome: "Falta de trazabilidad", texto: "no hay un historial consolidado de las solicitudes, lo que dificulta el seguimiento y el análisis." },
                        { nome: "Retrasos en las aprobaciones", texto: "la ausencia de un flujo estructurado genera cuellos de botella y aumenta el tiempo de respuesta." },
                        { nome: "Riesgo de fallas", texto: "mayor probabilidad de errores humanos, pérdida de información e inconsistencias en los registros." },
                        { nome: "Impacto organizacional", texto: "los colaboradores no reciben los recursos a tiempo, lo que afecta la eficiencia y la satisfacción interna." },
                    ],
                },
                {
                    titulo: "Persona",
                    blocos: [{
                        foto: jose,
                        titulo: "José Henrique",
                        texto: "27 años, trabaja en una empresa de TI en Recife y busca crecer en el área.",
                        itens: ["Problema: la demora al solicitar un equipo de TI, que genera descontento", "Objetivo: conseguir el equipo más rápido y mejorar su proactividad en el trabajo", "Solución: la automatización de ServiceNow, que optimiza ese proceso"],
                    }],
                },
                {
                    titulo: "Solución",
                    blocos: [{ titulo: "Reducir el tiempo de espera del equipo" }, { titulo: "Flujo automático para la aprobación de las solicitudes" }, { titulo: "Mejorar la proactividad en el trabajo" }],
                },
                {
                    titulo: "Recorrido del usuario",
                    passos: ["Accede al portal desde el Catálogo de Servicios y selecciona “Solicitud de Equipos de TI”", "Completa el formulario para solicitar el equipo", "La solicitud queda en análisis", "El gerente de TI analiza la solicitud"],
                    blocos: [
                        { titulo: "Si se aprueba", texto: "El soporte de TI define cómo será la entrega, el estado se actualiza a finalizado y el empleado recibe la notificación de la aprobación." },
                        { titulo: "Si se rechaza", texto: "El empleado recibe la notificación del rechazo, con el motivo, y el estado se actualiza a finalizado." },
                    ],
                },
                {
                    titulo: "Requisitos del cliente",
                    blocos: [
                        { titulo: "Empleado", itens: ["Interfaz simple e intuitiva para solicitar equipos", "Seguimiento del estado de la solicitud en tiempo real", "Notificaciones sobre aprobación o entrega", "Historial de solicitudes anteriores", "Garantía de seguridad y privacidad de los datos"] },
                        { titulo: "Soporte de TI", itens: ["Panel de control con una visión general de las solicitudes", "Priorización automática por tipo de equipo o urgencia", "Registro centralizado y trazable", "Informes de gestión y exportación de datos", "Control de inventario e integración con sistemas internos"] },
                    ],
                },
                {
                    titulo: "Entregas para el cliente",
                    passos: ["Sistema automatizado con flujo de aprobación digital", "Integración con sistemas internos", "Historial trazable de solicitudes", "Formulario estandarizado para solicitar equipos", "Notificaciones automáticas por correo o en el sistema", "Control de acceso por perfil de usuario", "Capacitación y material de apoyo para usuarios"],
                },
                {
                    titulo: "Riesgos y consecuencias",
                    tabela: {
                        colunas: ["Riesgos", "Consecuencias"],
                        linhas: [
                            { nome: "Resistencia de los usuarios a la nueva plataforma", celulas: ["Baja adopción y regreso al proceso manual"] },
                            { nome: "Integración mal configurada con sistemas existentes", celulas: ["Pérdida de datos o interrupción de procesos internos"] },
                            { nome: "Restricciones de presupuesto o de plazo", celulas: ["Retrasos en la entrega y menor calidad de la solución"] },
                            { nome: "Fallas en los controles de acceso", celulas: ["Personas no autorizadas pueden ver o modificar información confidencial"] },
                            { nome: "Prioridad a otros proyectos de la institución", celulas: ["Retrasos en la implementación y conclusión del sistema"] },
                        ],
                    },
                },
                {
                    titulo: "Modelo Lean Canvas",
                    blocos: [
                        { titulo: "Problema", itens: ["Registros manuales y descentralizados", "Falta de trazabilidad e historial", "Reprocesos y retrasos en la aprobación", "Poca visibilidad de plazos, responsables y estado"] },
                        { titulo: "Propuesta de valor", itens: ["Centralizar y automatizar las solicitudes", "Aprobación por etapas", "Historial detallado de cada solicitud", "Menos fallas humanas y reprocesos"] },
                        { titulo: "Ventaja competitiva", itens: ["Proceso más rápido y trazable", "Historial completo para auditoría", "Escalable para nuevas demandas e integraciones"] },
                        { titulo: "Métricas clave", itens: ["Tiempo total del ciclo de la solicitud", "Solicitudes procesadas automáticamente", "Reducción de reprocesos y fallas manuales"] },
                        { titulo: "Segmento de clientes", itens: ["Área de TI y Service Desk", "Colaboradores que solicitan equipos", "Gerentes que aprueban las solicitudes", "Área financiera, cuando hace falta una compra"] },
                        { titulo: "Beneficios de la empresa", itens: ["Mayor productividad de TI", "Mejor control de activos", "Transparencia en el flujo", "Decisiones más acertadas"] },
                    ],
                },
                {
                    titulo: "Cómo se hacía antes",
                    blocos: [{ titulo: "De forma manual" }, { titulo: "Sin trazabilidad" }, { titulo: "Con reprocesos y retrasos" }],
                },
                {
                    titulo: "Cómo se hará ahora",
                    imagem: { ...FOTOS.formulario, alt: "Formulario de solicitud de equipo, con empleado, tipo de equipo, justificación y observaciones", credito: "Aplicación (pantalla en portugués)" },
                    texto: ["El empleado hace el pedido en un formulario estandarizado: indica el tipo de equipo, la justificación y las observaciones."],
                },
                {
                    titulo: "Construcción del MVP",
                    imagem: { ...FOTOS.fluxo, alt: "Flujo en Flow Designer con actualización del registro, notificaciones, solicitud de aprobación y los caminos de rechazo y aprobación", credito: "Flow Designer de ServiceNow" },
                    texto: [
                        "Cuando se crea una solicitud, el flujo actualiza el registro, avisa al empleado y pide la aprobación.",
                        "Con la respuesta, sigue uno de dos caminos, rechazada o aprobada: actualiza la solicitud y envía la notificación con el resultado.",
                    ],
                },
                {
                    titulo: "Formulario",
                    imagem: { ...FOTOS.registro, alt: "Registro de una solicitud con número, empleado, tipo de equipo, estado, aprobador y fechas", credito: "Aplicación (pantalla en portugués)" },
                    texto: ["Cada pedido se convierte en un registro con número, estado, quién lo aprobó y las fechas de solicitud y de procesamiento. Eso es lo que hace trazable el historial."],
                },
                {
                    titulo: "Implementaciones futuras",
                    passos: ["Auditoría automatizada con registro de aprobaciones y movimientos de los equipos", "Canal de autoservicio con chatbot para dudas y seguimiento"],
                },
                SQUAD,
            ],
            fim: { titulo: "¡Gracias!", texto: "Del pedido a la conclusión, todo en un solo lugar." },
        },
    },
};
