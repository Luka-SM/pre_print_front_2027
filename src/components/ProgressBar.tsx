
interface ProgressBarProps {
    questionNumber: number;
    totalQuestions: number;
}

export default function ProgressBar({
    questionNumber,
    totalQuestions
}: ProgressBarProps) {

    const progress = (questionNumber / totalQuestions) * 100;

    return (
        <main className="flex flex-col gap-4">
    
            <section className="text-base sm:text-lg">
                <p>
                    Pergunta <strong>{questionNumber}</strong> de {totalQuestions}
                </p>
            </section>
    
            <section className="h-2 w-full bg-gray-300 rounded-2xl overflow-hidden">
                <article
                    style={{ width: `${progress}%` }}
                    className="h-full bg-blue-600 rounded-2xl transition-all duration-500 ease-in-out"
                />
            </section>
    
        </main>
    );
}
