import { FaArrowRight } from "react-icons/fa6";
import type { QuestionProps, AnswerOption } from "../data/quizData";

interface QuestionPageProps {
    questionNumber: number;
    nextNumber: () => void;
    prevNumber: () => void;
    questionList: QuestionProps[];
    selectedAnswer: AnswerOption | null;
    onSelectAnswer: (answer: AnswerOption) => void;
    onFinish: () => void;
}

export default function Question({
    questionNumber,
    nextNumber,
    prevNumber,
    questionList,
    selectedAnswer,
    onSelectAnswer,
    onFinish,
}: QuestionPageProps) {
    const isLastQuestion = questionNumber === questionList.length;

    const handleNext = () => {
        if (isLastQuestion) {
            onFinish();
            return;
        }
        nextNumber();
    };

    const currentQuestion = questionList.find(
        (question) => question.questionNumber === questionNumber
    );

    if (!currentQuestion) return null;

    const answerList: { option: AnswerOption; value: string }[] = [
        { option: "A", value: currentQuestion.optionA },
        { option: "B", value: currentQuestion.optionB },
        { option: "C", value: currentQuestion.optionC },
        { option: "D", value: currentQuestion.optionD },
    ];

    return (
        <main className="flex flex-col gap-6 sm:gap-8">
            <section className="flex flex-col gap-4">
                <p className="text-xs text-gray-800 font-semibold">
                    PERGUNTA {String(questionNumber).padStart(2, "0")}
                </p>

                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold wrap-break-word">
                    {currentQuestion.question}
                </h1>

                <section className="flex flex-col gap-3 sm:gap-4">
                    {answerList.map((answer) => {
                        const isSelected = selectedAnswer === answer.option;

                        return (
                            <article
                                key={answer.option}
                                onClick={() => onSelectAnswer(answer.option)}
                                className={`
                                    flex gap-4 sm:gap-6 px-3 sm:px-4 py-3 sm:py-4 border rounded-md
                                    cursor-pointer transition-all duration-300
                                    md:hover:scale-102 hover:bg-blue-100
                                    ${isSelected
                                        ? "bg-blue-200 border-blue-600"
                                        : "bg-[#F8F9FB] border-gray-400"
                                    }
                                `}
                            >
                                <h2
                                    className={`
                                        border rounded-md px-2 h-fit shrink-0
                                        ${isSelected
                                            ? "border-blue-600 text-blue-700"
                                            : "border-gray-400"
                                        }
                                    `}
                                >
                                    {answer.option}
                                </h2>

                                <p className="text-sm sm:text-base wrap-break-word min-w-0">{answer.value}</p>
                            </article>
                        );
                    })}
                </section>
            </section>

            <hr className="w-full text-gray-300" />

            <section className="flex justify-between gap-2">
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
                        py-2 px-3 sm:px-4 text-sm sm:text-base rounded-md transition-all duration-300
                        ${selectedAnswer
                            ? "bg-blue-500 hover:cursor-pointer md:hover:scale-105 hover:bg-blue-600"
                            : "bg-blue-300 cursor-not-allowed"
                        }
                    `}
                >
                    <p>{isLastQuestion ? "Finalizar quiz" : "Próxima pergunta"}</p>
                    <FaArrowRight />
                </button>
            </section>
        </main>
    );
}