export type AnswerOption = "A" | "B" | "C" | "D";

export interface QuestionProps {
    questionNumber: number;
    question: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    correctAnswer: AnswerOption;
}

export type QuizCategory =
    | "Backend"
    | "Frontend"
    | "UXUI"
    | "Infraestrutura"
    | "Comunicação"
    | "Business";

export const quizList: Record<QuizCategory, QuestionProps[]> = {
    Backend: [
        {
            questionNumber: 1,
            question: "Dentro de um projeto de tecnologia, qual é a principal responsabilidade do Back-end?",
            optionA: "Desenvolver o visual das telas e definir a experiência do usuário",
            optionB: "Gerenciar a lógica do sistema, processar dados e garantir o funcionamento das funcionalidades",
            optionC: "Definir as cores, fontes e identidade visual do aplicativo",
            optionD: "Organizar o cronograma e priorizar as entregas do projeto",
            correctAnswer: "B"
        },
        {
            questionNumber: 2,
            question: "Como o Front-end e o Back-end se comunicam durante o funcionamento de uma aplicação?",
            optionA: "Por meio de APIs, que permitem a troca de informações entre as duas partes",
            optionB: "Por meio de reuniões diárias entre os desenvolvedores",
            optionC: "Por meio dos arquivos de design enviados pelo Figma",
            optionD: "Por meio da conexão direta entre os computadores dos desenvolvedores",
            correctAnswer: "A"
        },
        {
            questionNumber: 3,
            question: "Qual é a principal função de um banco de dados em uma aplicação?",
            optionA: "Armazenar e organizar informações utilizadas pelo sistema",
            optionB: "Criar automaticamente o visual das páginas",
            optionC: "Controlar a comunicação entre os membros da equipe",
            optionD: "Hospedar os arquivos de design do projeto",
            correctAnswer: "A"
        },
        {
            questionNumber: 4,
            question: "Durante o desenvolvimento de uma aplicação, o que é uma API?",
            optionA: "Uma ferramenta utilizada exclusivamente para criar interfaces visuais",
            optionB: "Um banco de dados responsável por armazenar todas as informações",
            optionC: "Uma interface que permite a comunicação e a troca de informações entre diferentes sistemas",
            optionD: "Uma linguagem de programação utilizada para desenvolver aplicativos",
            correctAnswer: "C"
        },
        {
            questionNumber: 5,
            question: "Um usuário tenta realizar o login, mas digita uma senha incorreta. Qual deve ser o comportamento esperado do Back-end?",
            optionA: "Permitir o acesso e corrigir a senha automaticamente",
            optionB: "Ignorar a tentativa e não retornar nenhuma informação",
            optionC: "Retornar uma resposta indicando que as credenciais estão incorretas",
            optionD: "Apagar o cadastro do usuário para evitar novas tentativas",
            correctAnswer: "C"
        },
        {
            questionNumber: 6,
            question: "Por que é importante proteger as informações dos usuários no Back-end?",
            optionA: "Para impedir que o Front-end tenha acesso ao código CSS",
            optionB: "Para evitar acessos não autorizados e proteger dados sensíveis",
            optionC: "Para deixar as páginas mais bonitas e organizadas",
            optionD: "Para diminuir a quantidade de reuniões durante o desenvolvimento",
            correctAnswer: "B"
        },
        {
            questionNumber: 7,
            question: "O Front-end precisa exibir o nome e o e-mail de um usuário cadastrado. Qual é a responsabilidade do Back-end nesse processo?",
            optionA: "Criar os componentes visuais que apresentarão os dados",
            optionB: "Definir a posição dos textos na tela",
            optionC: "Buscar os dados necessários e disponibilizá-los ao Front-end por meio de uma API",
            optionD: "Criar uma nova identidade visual para a tela de perfil",
            correctAnswer: "C"
        },
    ],

    Frontend: [
        {
            questionNumber: 1,
            question: "Qual é a principal responsabilidade do desenvolvimento Front-end?",
            optionA: "Gerenciar bancos de dados e armazenar informações dos usuários",
            optionB: "Construir a interface visual e as interações com as quais o usuário tem contato",
            optionC: "Administrar servidores e controlar requisições de rede",
            optionD: "Desenvolver exclusivamente algoritmos de inteligência artificial",
            correctAnswer: "B"
        },
        {
            questionNumber: 2,
            question: "Quais são as três principais tecnologias utilizadas no desenvolvimento Front-end?",
            optionA: "Python, SQL e Java",
            optionB: "C, C++ e Assembly",
            optionC: "HTML, CSS e JavaScript",
            optionD: "PHP, Ruby e C#",
            correctAnswer: "C"
        },
        {
            questionNumber: 3,
            question: "Qual é a função principal do CSS em uma página web?",
            optionA: "Definir a estrutura semântica do conteúdo",
            optionB: "Criar e gerenciar o banco de dados da aplicação",
            optionC: "Controlar as requisições entre cliente e servidor",
            optionD: "Definir cores, fontes, espaçamentos e organização visual dos elementos",
            correctAnswer: "D"
        },
        {
            questionNumber: 4,
            question: "Imagine que você está desenvolvendo um site e deseja que um botão fique azul quando o usuário passar o mouse sobre ele. Qual recurso do CSS permite implementar esse comportamento?",
            optionA: ":hover",
            optionB: ":active-page",
            optionC: "@mouseover",
            optionD: "onClick()",
            correctAnswer: "A"
        },
        {
            questionNumber: 5,
            question: "O que significa dizer que um site é responsivo?",
            optionA: "Que ele possui animações em todos os seus elementos",
            optionB: "Que ele carrega exclusivamente em computadores",
            optionC: "Que seu layout se adapta a diferentes tamanhos de tela e dispositivos",
            optionD: "Que ele utiliza obrigatoriamente JavaScript em todas as páginas",
            correctAnswer: "C"
        },
        {
            questionNumber: 6,
            question: "Qual é a principal finalidade do Git no desenvolvimento Front-end?",
            optionA: "Criar interfaces gráficas automaticamente",
            optionB: "Controlar versões do código e facilitar o trabalho colaborativo entre desenvolvedores",
            optionC: "Substituir HTML, CSS e JavaScript",
            optionD: "Hospedar bancos de dados na nuvem",
            correctAnswer: "B"
        },
        {
            questionNumber: 7,
            question: "O que é um framework no desenvolvimento Front-end?",
            optionA: "Uma linguagem de programação utilizada exclusivamente para estilizar páginas",
            optionB: "Um conjunto de ferramentas, bibliotecas e padrões que facilita e organiza o desenvolvimento de aplicações",
            optionC: "Um programa utilizado para hospedar sites na internet",
            optionD: "Um banco de dados especializado em aplicações web",
            correctAnswer: "B"
        },
    ],


    UXUI: [
        {
            questionNumber: 1,
            question: "O que significa UX (User Experience)?",
            optionA: "Experiência do Usuário",
            optionB: "Interface do Usuário",
            optionC: "Design Universal",
            optionD: "Experiência Digital",
            correctAnswer: "A"
        },
        {
            questionNumber: 2,
            question: "Qual é o principal objetivo do UI Design?",
            optionA: "Aumentar o número de usuários",
            optionB: "Criar interfaces visuais e interativas",
            optionC: "Programar o funcionamento do sistema",
            optionD: "Analisar exclusivamente os dados dos usuários",
            correctAnswer: "B"
        },
        {
            questionNumber: 3,
            question: "Qual é a principal preocupação do UX Design?",
            optionA: "A aparência dos ícones",
            optionB: "A quantidade de cores utilizadas",
            optionC: "A experiência, facilidade e satisfação do usuário",
            optionD: "A velocidade de programação",
            correctAnswer: "C"
        },
        {
            questionNumber: 4,
            question: "O que é um wireframe?",
            optionA: "Uma versão final do aplicativo",
            optionB: "Um protótipo totalmente funcional",
            optionC: "Um esboço da estrutura de uma interface",
            optionD: "Um relatório de desempenho",
            correctAnswer: "C"
        },
        {
            questionNumber: 5,
            question: "Por que é importante realizar testes de usabilidade?",
            optionA: "Para verificar dificuldades dos usuários",
            optionB: "Para escolher apenas as cores da interface",
            optionC: "Para eliminar a necessidade de pesquisas",
            optionD: "Para garantir que o código não tenha erros",
            correctAnswer: "A"
        },
    ],

    Infraestrutura: [
        {
            questionNumber: 1,
            question: "O que é um servidor?",
            optionA: "Um computador que guarda e entrega sites, arquivos ou sistemas para outras pessoas",
            optionB: "Um tipo de cabo de internet",
            optionC: "Um programa para editar fotos",
            optionD: "Uma rede social",
            correctAnswer: "A"
        },
        {
            questionNumber: 2,
            question: "Para que serve uma rede de computadores?",
            optionA: "Para deixar o computador mais bonito",
            optionB: "Para conectar dispositivos e permitir que troquem informações",
            optionC: "Para apagar arquivos antigos",
            optionD: "Para aumentar a bateria do notebook",
            correctAnswer: "B"
        },
        {
            questionNumber: 3,
            question: "O que significa `nuvem` (cloud) em tecnologia?",
            optionA: "Um software que prevê o clima",
            optionB: "Um tipo de antivírus",
            optionC: "Usar computadores e serviços de outra empresa pela internet, em vez de ter tudo no seu próprio local",
            optionD: "Computadores que ficam guardados no teto",
            correctAnswer: "C"
        },
        {
            questionNumber: 4,
            question: "Por que fazer backup é importante?",
            optionA: "Para o computador ficar mais rápido",
            optionB: "Para ter uma cópia dos dados caso algo seja perdido ou apagado",
            optionC: "Para gastar menos internet",
            optionD: "Para mudar a senha automaticamente",
            correctAnswer: "B"
        },
        {
            questionNumber: 5,
            question: "O que faz uma pessoa que trabalha com infraestrutura de TI?",
            optionA: "Cuida para que computadores, redes e servidores funcionem bem e com segurança",
            optionB: "Cria apenas logotipos e artes",
            optionC: "Vende produtos em lojas",
            optionD: "Escreve apenas textos para redes sociais",
            correctAnswer: "A"
        },
    ],

    Comunicação: [
        {
            questionNumber: 1,
            question: "O que significa comunicação assertiva?",
            optionA: "Falar em tom alto para impor uma opinião",
            optionB: "Expressar ideias de forma clara, direta e respeitosa",
            optionC: "Evitar conflitos concordando com tudo",
            optionD: "Utilizar apenas termos técnicos e formais",
            correctAnswer: "B"
        },
        {
            questionNumber: 2,
            question: "Qual é o principal objetivo de definir o público-alvo antes de criar uma campanha?",
            optionA: "Reduzir a quantidade de texto da mensagem",
            optionB: "Escolher apenas a rede social mais popular",
            optionC: "Adaptar a linguagem, o canal e a mensagem para quem realmente interessa",
            optionD: "Eliminar a necessidade de revisar o conteúdo",
            correctAnswer: "C"
        },
        {
            questionNumber: 3,
            question: "Na teoria da comunicação, o que é considerado um `ruído`?",
            optionA: "Qualquer interferência que dificulte ou distorça o entendimento da mensagem",
            optionB: "O uso de imagens e vídeos em uma apresentação",
            optionC: "O retorno dado pelo receptor ao emissor",
            optionD: "O canal escolhido para enviar a informação",
            correctAnswer: "A"
        },
        {
            questionNumber: 4,
            question: "O que é o `tom de voz` de uma marca ou organização?",
            optionA: "O volume do áudio utilizado em vídeos institucionais",
            optionB: "A personalidade e o estilo de linguagem usados para se comunicar com o público",
            optionC: "A lista de cores e fontes presentes no logotipo",
            optionD: "O número de publicações feitas por semana",
            correctAnswer: "B"
        },
        {
            questionNumber: 5,
            question: "Por que o feedback é essencial no processo de comunicação?",
            optionA: "Para garantir que a mensagem foi enviada rapidamente",
            optionB: "Para aumentar o número de seguidores nas redes sociais",
            optionC: "Para confirmar se a mensagem foi compreendida corretamente pelo receptor",
            optionD: "Para substituir o planejamento estratégico",
            correctAnswer: "C"
        },
    ],
    

    Business: [
        {
            questionNumber: 1,
            question: "Dentro de um projeto de tecnologia, qual é a principal responsabilidade do Product Owner (PO)?",
            optionA: "Definir a arquitetura do sistema e escolher as linguagens de programação.",
            optionB: "Priorizar o backlog e garantir que o produto entregue valor ao usuário.",
            optionC: "Desenhar o fluxo das telas e criar os protótipos visuais do projeto.",
            optionD: "Configurar o banco de dados e realizar os testes técnicos de código.",
            correctAnswer: "B"
        },
        {
            questionNumber: 2,
            question: "No acompanhamento dos projetos, a área de Business participa das Dailies. Qual é o foco principal dessa reunião?",
            optionA: "Apresentar o produto pronto para validar o visual com o cliente final.",
            optionB: "Fazer o levantamento inicial de ideias e o benchmark de mercado.",
            optionC: "Sincronizar o andamento do time e mapear impedimentos entre as áreas.",
            optionD: "Definir a identidade visual e aprovar a paleta de cores do aplicativo.",
            correctAnswer: "C"
        },
        {
            questionNumber: 3,
            question: "Por que Business acompanha o que cada frente (Front, Back, Design) está fazendo no dia a dia?",
            optionA: "Para revisar a qualidade do código escrito pelos desenvolvedores.",
            optionB: "Para desenhar as interfaces caso o time de Design precise de apoio.",
            optionC: "Para alinhar as entregas ao objetivo do produto e evitar gargalos.",
            optionD: "Para configurar as integrações entre o servidor e o banco de dados.",
            correctAnswer: "C"
        },
        {
            questionNumber: 4,
            question: "O time técnico avisou que não dará tempo de entregar tudo para a próxima sprint. O que Business deve fazer?",
            optionA: "Repriorizar as tarefas focando nas funcionalidades mais essenciais (MVP).",
            optionB: "Assumir a programação das telas restantes para acelerar o desenvolvimento.",
            optionC: "Manter todas as tarefas no prazo original e cobrar horas extras do time.",
            optionD: "Pausar o desenvolvimento e refazer toda a identidade visual do zero.",
            correctAnswer: "A"
        },
        {
            questionNumber: 5,
            question: "Na Daily, Front-end avisa que está travado esperando uma tela de Design. Qual é a postura esperada de Business?",
            optionA: "Pedir para o Front-end programar a tela sem layout e ajustar depois.",
            optionB: "Deixar a tarefa parada até o final da sprint para resolver na retrospectiva.",
            optionC: "Alinhar a prioridade com Design para destravar aquela entrega específica.",
            optionD: "Mudar o foco do projeto e cancelar a funcionalidade que depende da tela.",
            correctAnswer: "C"
        },
    ],
};

export const areaMapping: Record<string, QuizCategory> = {
    "Back-End": "Backend",
    "Front-End": "Frontend",
    "UX/UI": "UXUI",
    "Infraestrutura": "Infraestrutura",
    "Comunicação": "Comunicação",
    "Business": "Business",
};

// Retorna quantas perguntas uma área tem (0 se a área não existir)
export const getQuestionCount = (area: string): number => {
    const category = areaMapping[area];
    return category ? quizList[category].length : 0;
};