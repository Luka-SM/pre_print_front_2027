
interface ProgressBarProps {
    questionNumber: number,
}

//terminar lógica da barra de progresso

export default function ProgressBar({ questionNumber }: ProgressBarProps){

    const totalQuestions = 5
    const progress = (questionNumber / totalQuestions) * 100

    return(
        <main className="flex flex-col gap-4">
            <section className="text-lg">
                <p>Pergunta <strong>{questionNumber}</strong> de {totalQuestions}</p>
            </section>
            
            <section className="h-2 w-full bg-gray-300 rounded-2xl overflow-hidden">
                <article 
                style={{width: `${progress}%`}}
                className="h-full bg-blue-600 rounded-2xl transition-all duration-500 ease-in-out"></article>
            </section>
        </main>
    )
}