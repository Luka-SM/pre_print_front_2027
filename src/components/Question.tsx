import { FaArrowRight } from "react-icons/fa6";

interface QuestionProps {
    questionNumber: number,
    question: string,
    optionA: string,
    optionB: string,
    optionC: string,
    optionD: string,
}

interface QuestionPageProps {
    questionNumber: number,
    nextNumber: (questionNumber: number) => void,
    prevNumber: (questionNumber: number) => void,
    questionList: QuestionProps[]
}

export default function Question({ questionNumber, nextNumber, prevNumber, questionList }: QuestionPageProps) {
    
    const currentQuestion = questionList.find((question) => question.questionNumber === questionNumber)

    const answerList = [
        {option: "A", value: currentQuestion?.optionA},
        {option: "B", value: currentQuestion?.optionB},
        {option: "C", value: currentQuestion?.optionC},
        {option: "D", value: currentQuestion?.optionD},
    ]


    return(
        <main className="flex flex-col gap-8">

            <section className="flex flex-col gap-4">

                <p className="text-xs text-gray-800 font-semibold">PERGUNTA 0{questionNumber}</p>

                <h1 className="text-3xl font-bold wrap-break-word">{currentQuestion?.question}</h1>

                <section className="flex flex-col gap-4">
                    {answerList.map((answer) => (
                        <article className="bg-[#F8F9FB] flex gap-6 px-4 py-4 border border-gray-400 rounded-md hover:scale-102 hover:cursor-pointer hover:bg-gray-300 transition-all duration-300">
                            <h2 className="border border-gray-400 rounded-md px-2">{answer.option}</h2>
                            <p>{answer.value}</p>
                        </article>
                    ))}
                </section>
            </section>

            <hr className="w-full text-gray-300"/>

            <section className="flex justify-between">
                <button onClick={() => prevNumber(questionNumber)} className="flex gap-2 items-center text-gray-400 hover:text-gray-800 hover:cursor-pointer transition-colors duration-200">
                    <FaArrowRight className="rotate-180"/>
                    <p>Anterior</p>
                </button>

                <button onClick={() => nextNumber(questionNumber)} className="flex gap-2 items-center bg-blue-400 text-white font-semibold py-2 px-4 rounded-md hover:cursor-pointer hover:scale-105 hover:bg-blue-600 transition-all duration-300">
                    {currentQuestion?.questionNumber === 5 ?
                        <p>Finalizar quiz</p>
                    :
                        <p>Próxima pergunta</p>
                    }
                    <FaArrowRight/>
                </button>
            </section>

        </main>
    )
}