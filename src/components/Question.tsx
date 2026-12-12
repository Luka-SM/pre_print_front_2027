
import { FaArrowRight } from "react-icons/fa6";
import type { QuestionProps } from "../pages/QuizPage";
import { useNavigate } from "react-router-dom";


type AnswerOption = "A" | "B" | "C" | "D";

interface QuestionPageProps {
    questionNumber: number;
    nextNumber: () => void;
    prevNumber: () => void;
    questionList: QuestionProps[];
    selectedAnswer: AnswerOption | null;
    onSelectAnswer: (answer: AnswerOption) => void;
}

export default function Question({
    questionNumber,
    nextNumber,
    prevNumber,
    questionList,
    selectedAnswer,
    onSelectAnswer
}: QuestionPageProps) {
    
    const navigate = useNavigate()
    const handleNext = () => {
        if (questionNumber === questionList.length) {
            navigate("/results");
            return;
        }
    
        nextNumber();
    };

    const currentQuestion = questionList.find(
        (question) => question.questionNumber === questionNumber
    );

    if (!currentQuestion) return null;

    const answerList: {
        option: AnswerOption;
        value: string;
    }[] = [
        { option: "A", value: currentQuestion.optionA },
        { option: "B", value: currentQuestion.optionB },
        { option: "C", value: currentQuestion.optionC },
        { option: "D", value: currentQuestion.optionD },
    ];


    return (
        <main className="flex flex-col gap-8">

            <section className="flex flex-col gap-4">

                <p className="text-xs text-gray-800 font-semibold">
                    PERGUNTA 0{questionNumber}
                </p>

                <h1 className="text-3xl font-bold wrap-break-word">
                    {currentQuestion.question}
                </h1>

                <section className="flex flex-col gap-4">

                    {answerList.map((answer) => {

                        const isSelected = selectedAnswer === answer.option;

                        return (
                            <article
                                key={answer.option}
                                onClick={() => onSelectAnswer(answer.option)}
                                className={`
                                    flex gap-6 px-4 py-4 border rounded-md
                                    cursor-pointer transition-all duration-300
                                    hover:scale-102 hover:bg-blue-100
                                    ${isSelected
                                        ? "bg-blue-200 border-blue-600"
                                        : "bg-[#F8F9FB] border-gray-400"
                                    }
                                `}
                            >
                                <h2 className={`
                                    border rounded-md px-2
                                    ${isSelected
                                        ? "border-blue-600 text-blue-700"
                                        : "border-gray-400"
                                    }
                                `}>
                                    {answer.option}
                                </h2>

                                <p>{answer.value}</p>
                            </article>
                        );
                    })}

                </section>
            </section>

            <hr className="w-full text-gray-300" />

            <section className="flex justify-between">

                <button
                    onClick={prevNumber}
                    disabled={questionNumber === 1}
                    className="flex gap-2 items-center text-gray-400 hover:text-gray-800 hover:cursor-pointer transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <FaArrowRight className="rotate-180" />
                    <p>Anterior</p>
                </button>

                <button
                    onClick={handleNext}
                    disabled={!selectedAnswer}
                    className={`
                        flex gap-2 items-center text-white font-semibold
                        py-2 px-4 rounded-md transition-all duration-300
                        ${selectedAnswer
                            ? "bg-blue-500 hover:cursor-pointer hover:scale-105 hover:bg-blue-600"
                            : "bg-blue-300 cursor-not-allowed"
                        }
                    `}
                >
                    {questionNumber === questionList.length
                        ? <p>Finalizar quiz</p>
                        : <p>Próxima pergunta</p>
                    }

                    <FaArrowRight />
                </button>

            </section>

        </main>
    );
}
