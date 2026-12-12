import Header from "../components/Header";
import { FaArrowRight } from "react-icons/fa6";
import { LuCodeXml } from "react-icons/lu";
import ProgressBar from "../components/ProgressBar";
import Question from "../components/Question";
import { useEffect, useState } from "react";
import { Timer } from "../components/Timer";
import { useNavigate, useLocation } from "react-router-dom";
import { formatTime } from "../utils/formatTime";
import { quizList, areaMapping } from "../data/quizData";

export type AnswerOption = "A" | "B" | "C" | "D";

// Interface das perguntas
export interface QuestionProps {
    questionNumber: number;
    question: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    correctAnswer: AnswerOption;
}

// Categorias disponíveis
type QuizCategory =
    | "Backend"
    | "Frontend"
    | "UXUI"
    | "Infraestrutura"
    | "Comunicação"
    | "Business";

export default function QuizPage() {

    const navigate = useNavigate()
    const location = useLocation()

    const goHome = () => navigate("/")

    const selectedArea: string = location.state?.area
    const userName: string = location.state?.name ?? ""
    // Quiz e perguntas da categoria selecionada
    const currentQuiz: QuizCategory = areaMapping[selectedArea] || "Business";
    const currentQuestions = quizList[currentQuiz];

    // Estados
    const [questionNumber, setQuestionNumber] = useState<number>(1);
    const [answersByQuestion, setAnswersByQuestion] = useState<
        Record<number, AnswerOption>
    >({});

    // Resposta selecionada na pergunta atual (null se ainda não respondeu)
    const selectedAnswer: AnswerOption | null =
        answersByQuestion[questionNumber] ?? null;

    // Navegação
    const nextNumber = () => {
        if (!selectedAnswer) return; // não avança sem responder
        setQuestionNumber((prev) =>
            Math.min(prev + 1, currentQuestions.length)
        );
    };

    const prevNumber = () => {
        setQuestionNumber((prev) => Math.max(prev - 1, 1));
    };

    // Salva a alternativa escolhida
    const handleSelectAnswer = (answer: AnswerOption) => {
        setAnswersByQuestion((prev) => ({
            ...prev,
            [questionNumber]: answer,
        }));
    };

    // Calcula a pontuação a partir das respostas (sempre consistente)
    const calculateScore = () =>
        currentQuestions.reduce(
            (total, q) =>
                answersByQuestion[q.questionNumber] === q.correctAnswer
                    ? total + 1
                    : total,
            0
        );

    const handleFinish = () => {
        if (!selectedAnswer) return;
    
        const score = calculateScore();
    
        navigate("/results", {
            state: {
                area: selectedArea,
                name: userName,
                questions: currentQuestions.length,
                correctAnswers: score,
                time: formatTime(seconds),
            },
        });
    };

    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <main className="bg-white flex flex-col w-full min-h-screen">
            <Header />
    
            <section className="flex flex-col flex-1 px-4 sm:px-8 md:px-16 lg:px-32 xl:px-80 pt-6 sm:pt-12 pb-8 gap-4 sm:gap-6">
                <button
                    onClick={goHome}
                    className="flex items-center gap-2 text-gray-800 hover:cursor-pointer"
                >
                    <FaArrowRight className="rotate-180" />
                    <p>Voltar ao início</p>
                </button>
    
                <article className="flex flex-col sm:flex-row sm:justify-between gap-4">
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <div className="bg-[#DEF2FE] flex h-fit justify-center items-center p-3 sm:p-4 rounded-lg shrink-0">
                            <LuCodeXml className="text-xl sm:text-2xl text-[#007FC8]" />
                        </div>
    
                        <div className="flex flex-col min-w-0">
                            <h2 className="text-gray-800 font-semibold text-sm sm:text-base">SEU DESAFIO</h2>
                            <h1 className="font-bold text-2xl sm:text-3xl wrap-break-word">
                                Quiz de {currentQuiz}
                            </h1>
                        </div>
                    </div>
    
                    <div className="self-start sm:self-auto">
                        <Timer seconds={seconds}/>
                    </div>
                </article>
    
                <ProgressBar
                    questionNumber={questionNumber}
                    totalQuestions={currentQuestions.length}
                />
    
                <Question
                    questionNumber={questionNumber}
                    nextNumber={nextNumber}
                    prevNumber={prevNumber}
                    questionList={currentQuestions}
                    selectedAnswer={selectedAnswer}
                    onSelectAnswer={handleSelectAnswer}
                    onFinish={handleFinish}
                />
            </section>
        </main>
    );
}
