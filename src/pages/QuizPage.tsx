import Header from "../components/Header";
import { FaArrowRight } from "react-icons/fa6";
import { LuCodeXml } from "react-icons/lu";
import ProgressBar from "../components/ProgressBar";
import Question from "../components/Question";
import { useState } from "react";
import { Timer } from "../components/Timer";

export default function QuizPage(){

    const [questionNumber, setQuestionNumber] = useState<number>(1)

    const next = (questionNumber: number) => {
        if (questionNumber < 5) {
            setQuestionNumber((prev) => (
                prev + 1
            ))
        }
    }

    const prev = (questionNumber: number) => {
        if (questionNumber > 1) {
            setQuestionNumber((prev) => (
                prev - 1
            ))
        }
    }

    const questionList = [
        {questionNumber: 1, question: "Qual linguagem define a estrutura de uma página web?", optionA: "CSS", optionB: "SQL", optionC: "HTML", optionD: "Python"},
        {questionNumber: 2, question: "Qual propriedade CSS cria um layout flexível?", optionA: "display: flex", optionB: "position: fixed", optionC: "text-align: center", optionD: "font-style: italic"},
        {questionNumber: 3, question: "No React, para que serve o useState?", optionA: "Fazer consultas SQL", optionB: "Configurar o servidor", optionC: "Importar imagens", optionD: "Gerenciar o estado de um componente"},
        {questionNumber: 4, question: "O que caracteriza um site responsivo?", optionA: "Usa apenas imagens", optionB: "Adapta-se a diferentes tamanhos de tela", optionC: "Funciona somente no computador", optionD: "Não utiliza JavaScript"},
        {questionNumber: 5, question: "Qual atributo fornece uma descrição textual para uma imagem?", optionA: "href", optionB: "class", optionC: "alt", optionD: "id"},
    ]

    return(
        <main className="bg-white flex flex-col w-full min-h-screen">
            <Header></Header>

            <section className="flex flex-col flex-1 px-80 pt-12 gap-6">
                <button className="flex items-center gap-2 text-gray-800">
                    <FaArrowRight className="rotate-180"/>
                    <p>Voltar ao início</p>
                </button>

                <article className="flex justify-between">
                    <div className="flex items-center gap-4">
                        <div className="bg-[#DEF2FE] flex h-fit justify-center items-center p-4 rounded-lg">
                            <LuCodeXml className="text-2xl text-[#007FC8]"/>
                        </div>

                        <div className="flex flex-col">
                            <h2 className="text-gray-800 font-semibold">SEU DESAFIO</h2>
                            <h1 className="font-bold text-3xl">Quiz de Front-End</h1>
                        </div>
                    </div>

                    <Timer />
                </article>

                <ProgressBar
                questionNumber={questionNumber}
                />

                <Question 
                questionNumber={questionNumber}
                nextNumber={() => next(questionNumber)}
                prevNumber={() => prev(questionNumber)}
                questionList={questionList}
                />
            </section>
            


        </main>
    )
}