
import Header from "../components/Header";
import { FaArrowRight } from "react-icons/fa6";
import { LuCodeXml } from "react-icons/lu";
import ProgressBar from "../components/ProgressBar";
import Question from "../components/Question";
import { useState } from "react";
import { Timer } from "../components/Timer";
import { useNavigate, useLocation } from "react-router-dom";

// Interface das perguntas
export interface QuestionProps {
    questionNumber: number;
    question: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    correctAnswer: "A" | "B" | "C" | "D";
}

// Categorias disponíveis
type QuizCategory =
    | "Backend"
    | "Frontend"
    | "UXUI"
    | "Infraestrutura"
    | "Comunicação"
    | "Business";

// Estrutura dos quizzes
const quizList: Record<QuizCategory, QuestionProps[]> = {
    Backend: [
        {
            questionNumber: 1,
            question: "Qual linguagem é frequentemente utilizada para desenvolver APIs no backend?",
            optionA: "HTML",
            optionB: "Node.js",
            optionC: "CSS",
            optionD: "Figma",
            correctAnswer: "B"
        },
        {
            questionNumber: 2,
            question: "O que é uma API?",
            optionA: "Uma linguagem de estilização",
            optionB: "Um banco de dados",
            optionC: "Uma interface de comunicação entre sistemas",
            optionD: "Um editor de código",
            correctAnswer: "C"
        },
        {
            questionNumber: 3,
            question: "Qual é a principal função de um banco de dados?",
            optionA: "Armazenar e organizar informações",
            optionB: "Criar interfaces visuais",
            optionC: "Compilar arquivos CSS",
            optionD: "Hospedar imagens localmente",
            correctAnswer: "A"
        },
        {
            questionNumber: 4,
            question: "O que significa CRUD?",
            optionA: "Create, Run, Update, Delete",
            optionB: "Connect, Read, Upload, Deploy",
            optionC: "Code, Render, Use, Debug",
            optionD: "Create, Read, Update, Delete",
            correctAnswer: "D"
        },
        {
            questionNumber: 5,
            question: "Qual protocolo é utilizado para comunicação entre clientes e servidores na web?",
            optionA: "FTP",
            optionB: "HTTP",
            optionC: "SMTP",
            optionD: "SSH",
            correctAnswer: "B"
        },
    ],

    
    Frontend: [
        {
            questionNumber: 1,
            question: "Qual linguagem define a estrutura de uma página web?",
            optionA: "CSS",
            optionB: "SQL",
            optionC: "HTML",
            optionD: "Python",
            correctAnswer: "C"
        },
        {
            questionNumber: 2,
            question: "Qual propriedade CSS cria um layout flexível?",
            optionA: "display: flex",
            optionB: "position: fixed",
            optionC: "text-align: center",
            optionD: "font-style: italic",
            correctAnswer: "A"
        },
        {
            questionNumber: 3,
            question: "No React, para que serve o useState?",
            optionA: "Fazer consultas SQL",
            optionB: "Configurar o servidor",
            optionC: "Importar imagens",
            optionD: "Gerenciar o estado de um componente",
            correctAnswer: "D"
        },
        {
            questionNumber: 4,
            question: "O que caracteriza um site responsivo?",
            optionA: "Usa apenas imagens",
            optionB: "Adapta-se a diferentes tamanhos de tela",
            optionC: "Funciona somente no computador",
            optionD: "Não utiliza JavaScript",
            correctAnswer: "B"
        },
        {
            questionNumber: 5,
            question: "Qual atributo fornece uma descrição textual para uma imagem?",
            optionA: "href",
            optionB: "class",
            optionC: "alt",
            optionD: "id",
            correctAnswer: "C"
        },
    ],


    UXUI: [
        {
            questionNumber: 1,
            question: "Qual é a principal diferença entre UX e UI?",
            optionA: "UX trata da experiência; UI trata da interface visual",
            optionB: "UX trata apenas de cores; UI trata de programação",
            optionC: "Ambos são exclusivamente linguagens de programação",
            optionD: "Não existe diferença entre eles",
            correctAnswer: "A"
        },
        {
            questionNumber: 2,
            question: "O que é um wireframe?",
            optionA: "Uma versão final de um aplicativo",
            optionB: "Um código utilizado no backend",
            optionC: "Uma representação estrutural simplificada de uma interface",
            optionD: "Um banco de dados visual",
            correctAnswer: "C"
        },
        {
            questionNumber: 3,
            question: "Qual é o objetivo de um teste de usabilidade?",
            optionA: "Verificar a velocidade do servidor",
            optionB: "Avaliar a facilidade de uso de um produto",
            optionC: "Encontrar erros de sintaxe",
            optionD: "Medir o desempenho financeiro",
            correctAnswer: "B"
        },
        {
            questionNumber: 4,
            question: "O que é prototipagem?",
            optionA: "A criação de um banco de dados",
            optionB: "A publicação definitiva de um produto",
            optionC: "A configuração de um servidor",
            optionD: "A criação de uma representação interativa de uma solução",
            correctAnswer: "D"
        },
        {
            questionNumber: 5,
            question: "O que significa design responsivo?",
            optionA: "Um design que utiliza apenas cores neutras",
            optionB: "Um design exclusivo para computadores",
            optionC: "Uma interface que se adapta a diferentes dispositivos e telas",
            optionD: "Uma interface sem imagens",
            correctAnswer: "C"
        },
    ],

    Infraestrutura: [
        {
            questionNumber: 1,
            question: "O que é computação em nuvem?",
            optionA: "Armazenamento exclusivo em dispositivos físicos",
            optionB: "Uma linguagem de programação",
            optionC: "Entrega de recursos computacionais pela internet",
            optionD: "Um sistema operacional",
            correctAnswer: "C"
        },
        {
            questionNumber: 2,
            question: "Qual é a função de um servidor?",
            optionA: "Criar layouts de páginas",
            optionB: "Fornecer serviços e recursos para outros dispositivos",
            optionC: "Editar arquivos de imagem",
            optionD: "Desenvolver protótipos",
            correctAnswer: "B"
        },
        {
            questionNumber: 3,
            question: "O que significa DNS?",
            optionA: "Domain Name System",
            optionB: "Digital Network Security",
            optionC: "Data Number Service",
            optionD: "Dynamic Network Software",
            correctAnswer: "A"
        },
        {
            questionNumber: 4,
            question: "Qual é a principal função de um firewall?",
            optionA: "Aumentar a velocidade do processador",
            optionB: "Armazenar arquivos",
            optionC: "Gerenciar interfaces gráficas",
            optionD: "Monitorar e controlar o tráfego de rede",
            correctAnswer: "D"
        },
        {
            questionNumber: 5,
            question: "O que é backup?",
            optionA: "Uma atualização de software",
            optionB: "Uma configuração de rede",
            optionC: "Uma cópia de segurança dos dados",
            optionD: "Um tipo de servidor",
            correctAnswer: "C"
        },
    ],

    Comunicação: [
        {
            questionNumber: 1,
            question: "Qual é um elemento essencial do processo de comunicação?",
            optionA: "Hardware",
            optionB: "Emissor, mensagem e receptor",
            optionC: "Banco de dados",
            optionD: "Código-fonte",
            correctAnswer: "B"
        },
        {
            questionNumber: 2,
            question: "O que caracteriza uma comunicação assertiva?",
            optionA: "Expressar ideias com clareza e respeito",
            optionB: "Impor opiniões sem ouvir os outros",
            optionC: "Evitar qualquer tipo de diálogo",
            optionD: "Utilizar apenas mensagens escritas",
            correctAnswer: "A"
        },
        {
            questionNumber: 3,
            question: "O que é escuta ativa?",
            optionA: "Falar continuamente durante uma conversa",
            optionB: "Ignorar opiniões diferentes",
            optionC: "Ouvir apenas as informações importantes",
            optionD: "Prestar atenção e demonstrar compreensão ao interlocutor",
            correctAnswer: "D"
        },
        {
            questionNumber: 4,
            question: "Qual é o principal objetivo do feedback?",
            optionA: "Criticar o trabalho de alguém",
            optionB: "Evitar conversas difíceis",
            optionC: "Fornecer informações para melhorar o desempenho",
            optionD: "Comparar pessoas de uma equipe",
            correctAnswer: "C"
        },
        {
            questionNumber: 5,
            question: "O que é comunicação não verbal?",
            optionA: "Comunicação feita exclusivamente por e-mail",
            optionB: "Transmissão de mensagens por gestos, expressões e postura",
            optionC: "Comunicação feita apenas por telefone",
            optionD: "Uso de palavras técnicas em uma conversa",
            correctAnswer: "B"
        },
    ],
    

    Business: [
        {
            questionNumber: 1,
            question: "O que é um modelo de negócio?",
            optionA: "Um planejamento de design",
            optionB: "Um conjunto de regras de programação",
            optionC: "A forma como uma empresa cria e gera valor",
            optionD: "Um relatório financeiro isolado",
            correctAnswer: "C"
        },
        {
            questionNumber: 2,
            question: "O que significa KPI?",
            optionA: "Key Performance Indicator",
            optionB: "Knowledge Process Integration",
            optionC: "Key Product Information",
            optionD: "Knowledge Performance Index",
            correctAnswer: "A"
        },
        {
            questionNumber: 3,
            question: "Qual é o principal objetivo de uma análise SWOT?",
            optionA: "Desenvolver interfaces",
            optionB: "Calcular impostos",
            optionC: "Definir linguagens de programação",
            optionD: "Identificar forças, fraquezas, oportunidades e ameaças",
            correctAnswer: "D"
        },
        {
            questionNumber: 4,
            question: "O que é público-alvo?",
            optionA: "Todos os funcionários de uma empresa",
            optionB: "Grupo de pessoas que uma empresa deseja alcançar",
            optionC: "A equipe responsável pelas vendas",
            optionD: "Os concorrentes de uma marca",
            correctAnswer: "B"
        },
        {
            questionNumber: 5,
            question: "O que é ROI?",
            optionA: "Retorno sobre o investimento",
            optionB: "Registro operacional interno",
            optionC: "Relatório de organização institucional",
            optionD: "Rendimento operacional integrado",
            correctAnswer: "A"
        },
    ],
};

const areaMapping: Record<string, QuizCategory> = {
    "Back-End": "Backend",
    "Front-End": "Frontend",
    "UX/UI": "UXUI",
    "Infraestrutura": "Infraestrutura",
    "Comunicação": "Comunicação",
    "Business": "Business",
};

export default function QuizPage() {

    const navigate = useNavigate()
    const goHome = () => {
        navigate("/")
    }

    const location = useLocation();

    const selectedArea: string = location.state?.area

    const [questionNumber, setQuestionNumber] = useState<number>(1);

    const next = () => {
        const currentQuestion = currentQuestions[questionNumber - 1];
        const selectedAnswer = answersByQuestion[questionNumber];
    
        // Não avança sem selecionar uma resposta
        if (!selectedAnswer) return;
    
        const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
        // Verifica se essa pergunta já foi contabilizada
        const previousResult = scoredAnswers[questionNumber];
    
        if (previousResult === undefined) {
            // Primeira vez contabilizando essa pergunta
            if (isCorrect) {
                setPoints((prev) => prev + 1);
            }
        } else if (previousResult !== isCorrect) {
            // Ajusta a pontuação caso a resposta tenha sido alterada
            setPoints((prev) => prev + (isCorrect ? 1 : -1));
        }
    
        setScoredAnswers((prev) => ({
            ...prev,
            [questionNumber]: isCorrect
        }));
    
        if (questionNumber < currentQuestions.length) {
            setQuestionNumber((prev) => prev + 1);
        } else {
            // Aqui você poderá finalizar o quiz e salvar o resultado
            console.log("Pontuação final:", points + (
                previousResult === undefined
                    ? (isCorrect ? 1 : 0)
                    : (previousResult !== isCorrect ? (isCorrect ? 1 : -1) : 0)
            ));
        }
    };

    const handleSelectAnswer = (answer: "A" | "B" | "C" | "D") => {
        setAnswersByQuestion((prev) => ({
            ...prev,
            [questionNumber]: answer
        }));
    };

    const prev = () => {
        if (questionNumber > 1) {
            setQuestionNumber((prev) => prev - 1);
        }
    };

    // Identifica o quiz correspondente
    const currentQuiz = areaMapping[selectedArea] || "Business";

    // Perguntas da categoria selecionada
    const currentQuestions = quizList[currentQuiz];

    const [points, setPoints] = useState(0);

    // Guarda a alternativa escolhida em cada pergunta
    const [answersByQuestion, setAnswersByQuestion] = useState<
        Record<number, "A" | "B" | "C" | "D">
    >({});

    // Guarda se cada pergunta já foi contabilizada
    const [scoredAnswers, setScoredAnswers] = useState<
        Record<number, boolean>
    >({});

    return (
        <main className="bg-white flex flex-col w-full min-h-screen">
            <Header />

            <section className="flex flex-col flex-1 px-80 pt-12 gap-6">

                <button onClick={goHome} className="flex items-center gap-2 text-gray-800 hover:cursor-pointer">
                    <FaArrowRight className="rotate-180" />
                    <p>Voltar ao início</p>
                </button>

                <article className="flex justify-between">
                    <div className="flex items-center gap-4">

                        <div className="bg-[#DEF2FE] flex h-fit justify-center items-center p-4 rounded-lg">
                            <LuCodeXml className="text-2xl text-[#007FC8]" />
                        </div>

                        <div className="flex flex-col">
                            <h2 className="text-gray-800 font-semibold">SEU DESAFIO</h2>
                            <h1 className="font-bold text-3xl">
                                Quiz de {currentQuiz}
                            </h1>
                        </div>

                    </div>
                    
                    <Timer />
                </article>

                <ProgressBar
                    questionNumber={questionNumber}
                    totalQuestions={currentQuestions.length}
                />

                <Question
                    questionNumber={questionNumber}
                    nextNumber={next}
                    prevNumber={prev}
                    questionList={currentQuestions}
                    selectedAnswer={answersByQuestion[questionNumber] ?? null}
                    onSelectAnswer={handleSelectAnswer}
                />

            </section>
        </main>
    );
}
