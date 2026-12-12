import { LuClock3, LuRefreshCw } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa6";
import { GoTrophy } from "react-icons/go";
import { getQuestionCount } from "../data/quizData";

interface RankProps {
    position: string,
    name: string,
    points: number,
    time: string,
}

interface ScoreProps {
    area: string,
    score: RankProps[],
    onRefresh: () => void,
    refreshing: boolean,
}

export default function Score({ area, score, onRefresh, refreshing }: ScoreProps) {

    const totalQuestions = getQuestionCount(area);

    return (
        <main className="flex flex-col">
            <section className="flex justify-between items-center py-4 gap-2">
                <article className="flex gap-2 items-center font-semibold text-base sm:text-lg min-w-0">
                    <GoTrophy className="text-blue-700 text-xl shrink-0" />
                    <h1 className="truncate">Ranking · {area}</h1>
                </article>
    
                <article className="flex gap-3 sm:gap-4 items-center text-gray-500 text-sm sm:text-base shrink-0">
                    <p>{score.length} participações</p>
                    <LuRefreshCw
                        onClick={onRefresh}
                        className={`
                            hover:scale-120 hover:cursor-pointer hover:text-gray-800
                            transition-all duration-200
                            ${refreshing ? "animate-spin pointer-events-none" : ""}
                        `}
                    />
                </article>
            </section>
    
            <section className="flex flex-col w-full h-full">
                <article className="bg-[#EBEFF4] flex w-full justify-between gap-2 px-2 sm:px-4 py-2 text-[#6C727E] text-xs sm:text-base">
                    <div className="flex flex-1 min-w-0 gap-3 sm:gap-12">
                        <p className="w-8 shrink-0">POS.</p>
                        <p className="flex-1 min-w-0">PARTICIPANTE</p>
                    </div>
    
                    <div className="flex gap-2 sm:gap-8 lg:gap-28 shrink-0">
                        <p className="w-14 sm:w-20 text-center">ACERTOS</p>
                        <p className="w-12 sm:w-16 text-center">TEMPO</p>
                    </div>
                </article>
    
                <article className="flex flex-col items-center h-96 sm:h-140 w-full overflow-y-auto scrollbar-none">
                    {score.length > 0 ? (
                        score.map((user) => {
                            const shortName = user.name.slice(0, 2).toUpperCase();
    
                            return (
                                <article
                                    key={user.position}
                                    className="flex w-full justify-between gap-2 px-2 sm:px-4 py-3 sm:py-4 text-[#6C727E] text-sm sm:text-base border-b border-gray-200"
                                >
                                    <div className="flex flex-1 min-w-0 gap-3 sm:gap-12">
                                        <p className="w-8 shrink-0 text-center">{user.position}</p>
    
                                        <div className="flex flex-1 min-w-0 gap-2 items-center">
                                            <p className="bg-gray-200 text-gray-800 p-1.5 rounded-full text-xs shrink-0">
                                                {shortName}
                                            </p>
    
                                            <p className="flex-1 min-w-0 truncate text-start font-semibold">
                                                {user.name}
                                            </p>
                                        </div>
                                    </div>
    
                                    <div className="flex gap-2 sm:gap-8 lg:gap-28 shrink-0">
                                        <p className="w-14 sm:w-20 text-center">
                                            {user.points}/{totalQuestions}
                                        </p>
                                        <p className="w-12 sm:w-16 text-center">{user.time}</p>
                                    </div>
                                </article>
                            );
                        })
                    ) : (
                        <div className="flex flex-col items-center w-full max-w-80 px-4 pt-16 sm:pt-40 gap-4">
                            <div className="flex flex-col items-center gap-2">
                                <div className="rounded-full bg-blue-100 w-16 h-16 flex justify-center items-center text-3xl text-blue-600">
                                    <GoTrophy />
                                </div>
                                <p className="font-semibold text-center">O primeiro lugar está esperando!</p>
                                <p className="text-center text-gray-500">
                                    Seja a primeira pessoa a deixar sua marca no quiz de {area}.
                                </p>
                            </div>
    
                            <button className="flex gap-2 items-center text-blue-600 hover:underline hover:cursor-pointer">
                                <p>Aceitar o desafio</p>
                                <FaArrowRight />
                            </button>
                        </div>
                    )}
                </article>
            </section>
    
            <section className="flex items-center gap-2 text-xs text-gray-500 pt-2 z-19">
                <LuClock3 />
                <p>Em caso de empate, o menor tempo ganha.</p>
            </section>
        </main>
    );
}