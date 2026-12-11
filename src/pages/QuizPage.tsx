
import Header from "../components/Header";
import { FaArrowRight } from "react-icons/fa6";
import { LuCodeXml } from "react-icons/lu";
import ProgressBar from "../components/ProgressBar";
import Question from "../components/Question";
import { useState } from "react";
import { Timer } from "../components/Timer";
import { useNavigate } from "react-router-dom";

// Interface das perguntas
export interface QuestionProps {
    questionNumber: number;
    question: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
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
        { questionNumber: 1, question: "Pergunta Backend 1?", optionA: "Backend 11", optionB: "Backend 12", optionC: "Backend 13", optionD: "Backend 14" },
        { questionNumber: 2, question: "Pergunta Backend 2?", optionA: "Backend 21", optionB: "Backend 22", optionC: "Backend 23", optionD: "Backend 24" },
        { questionNumber: 3, question: "Pergunta Backend 3?", optionA: "Backend 31", optionB: "Backend 32", optionC: "Backend 33", optionD: "Backend 34" },
        { questionNumber: 4, question: "Pergunta Backend 4?", optionA: "Backend 41", optionB: "Backend 42", optionC: "Backend 43", optionD: "Backend 44" },
        { questionNumber: 5, question: "Pergunta Backend 5?", optionA: "Backend 51", optionB: "Backend 52", optionC: "Backend 53", optionD: "Backend 54" },
    ],

    Frontend: [
        { questionNumber: 1, question: "Qual linguagem define a estrutura de uma página web?", optionA: "CSS", optionB: "SQL", optionC: "HTML", optionD: "Python" },
        { questionNumber: 2, question: "Qual propriedade CSS cria um layout flexível?", optionA: "display: flex", optionB: "position: fixed", optionC: "text-align: center", optionD: "font-style: italic" },
        { questionNumber: 3, question: "No React, para que serve o useState?", optionA: "Fazer consultas SQL", optionB: "Configurar o servidor", optionC: "Importar imagens", optionD: "Gerenciar o estado de um componente" },
        { questionNumber: 4, question: "O que caracteriza um site responsivo?", optionA: "Usa apenas imagens", optionB: "Adapta-se a diferentes tamanhos de tela", optionC: "Funciona somente no computador", optionD: "Não utiliza JavaScript" },
        { questionNumber: 5, question: "Qual atributo fornece uma descrição textual para uma imagem?", optionA: "href", optionB: "class", optionC: "alt", optionD: "id" },
    ],

    UXUI: [
        { questionNumber: 1, question: "Pergunta UXUI 1?", optionA: "UXUI 11", optionB: "UXUI 12", optionC: "UXUI 13", optionD: "UXUI 14" },
        { questionNumber: 2, question: "Pergunta UXUI 2?", optionA: "UXUI 21", optionB: "UXUI 22", optionC: "UXUI 23", optionD: "UXUI 24" },
        { questionNumber: 3, question: "Pergunta UXUI 3?", optionA: "UXUI 31", optionB: "UXUI 32", optionC: "UXUI 33", optionD: "UXUI 34" },
        { questionNumber: 4, question: "Pergunta UXUI 4?", optionA: "UXUI 41", optionB: "UXUI 42", optionC: "UXUI 43", optionD: "UXUI 44" },
        { questionNumber: 5, question: "Pergunta UXUI 5?", optionA: "UXUI 51", optionB: "UXUI 52", optionC: "UXUI 53", optionD: "UXUI 54" },
    ],

    Infraestrutura: [
        { questionNumber: 1, question: "Pergunta Infraestrutura 1?", optionA: "Infraestrutura 11", optionB: "Infraestrutura 12", optionC: "Infraestrutura 13", optionD: "Infraestrutura 14" },
        { questionNumber: 2, question: "Pergunta Infraestrutura 2?", optionA: "Infraestrutura 21", optionB: "Infraestrutura 22", optionC: "Infraestrutura 23", optionD: "Infraestrutura 24" },
        { questionNumber: 3, question: "Pergunta Infraestrutura 3?", optionA: "Infraestrutura 31", optionB: "Infraestrutura 32", optionC: "Infraestrutura 33", optionD: "Infraestrutura 34" },
        { questionNumber: 4, question: "Pergunta Infraestrutura 4?", optionA: "Infraestrutura 41", optionB: "Infraestrutura 42", optionC: "Infraestrutura 43", optionD: "Infraestrutura 44" },
        { questionNumber: 5, question: "Pergunta Infraestrutura 5?", optionA: "Infraestrutura 51", optionB: "Infraestrutura 52", optionC: "Infraestrutura 53", optionD: "Infraestrutura 54" },
    ],

    Comunicação: [
        { questionNumber: 1, question: "Pergunta Comunicação 1?", optionA: "Comunicação 11", optionB: "Comunicação 12", optionC: "Comunicação 13", optionD: "Comunicação 14" },
        { questionNumber: 2, question: "Pergunta Comunicação 2?", optionA: "Comunicação 21", optionB: "Comunicação 22", optionC: "Comunicação 23", optionD: "Comunicação 24" },
        { questionNumber: 3, question: "Pergunta Comunicação 3?", optionA: "Comunicação 31", optionB: "Comunicação 32", optionC: "Comunicação 33", optionD: "Comunicação 34" },
        { questionNumber: 4, question: "Pergunta Comunicação 4?", optionA: "Comunicação 41", optionB: "Comunicação 42", optionC: "Comunicação 43", optionD: "Comunicação 44" },
        { questionNumber: 5, question: "Pergunta Comunicação 5?", optionA: "Comunicação 51", optionB: "Comunicação 52", optionC: "Comunicação 53", optionD: "Comunicação 54" },
    ],

    Business: [
        { questionNumber: 1, question: "Pergunta Business 1?", optionA: "Business 11", optionB: "Business 12", optionC: "Business 13", optionD: "Business 14" },
        { questionNumber: 2, question: "Pergunta Business 2?", optionA: "Business 21", optionB: "Business 22", optionC: "Business 23", optionD: "Business 24" },
        { questionNumber: 3, question: "Pergunta Business 3?", optionA: "Business 31", optionB: "Business 32", optionC: "Business 33", optionD: "Business 34" },
        { questionNumber: 4, question: "Pergunta Business 4?", optionA: "Business 41", optionB: "Business 42", optionC: "Business 43", optionD: "Business 44" },
        { questionNumber: 5, question: "Pergunta Business 5?", optionA: "Business 51", optionB: "Business 52", optionC: "Business 53", optionD: "Business 54" },
    ],
};

export default function QuizPage() {

    const navigate = useNavigate()
    const goHome = () => {
        navigate('/')
    }

    const [questionNumber, setQuestionNumber] = useState<number>(1);

    const next = () => {
        if (questionNumber < currentQuestions.length) {
            setQuestionNumber((prev) => prev + 1);
        }
    };

    const prev = () => {
        if (questionNumber > 1) {
            setQuestionNumber((prev) => prev - 1);
        }
    };

    // Categoria selecionada
    const currentQuiz: QuizCategory = "Business";

    // Perguntas da categoria selecionada
    const currentQuestions = quizList[currentQuiz];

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
                />

            </section>
        </main>
    );
}
