import type { IconType } from "react-icons";
import { GoArrowUpRight } from "react-icons/go";

interface QuizCardProps {
    Icon: IconType,
    bgColor: string,
    textColor: string,
    area: string,
    text: string,
    questionCount: number,
    selected: boolean,
    onSelect: () => void,
}

export default function QuizCard({
    Icon,
    bgColor,
    textColor,
    area,
    text,
    questionCount,
    selected,
    onSelect
}: QuizCardProps) {

    return (
        <main
            onClick={onSelect}
            className={`
                flex flex-col min-h-40 w-full border border-gray-300 rounded-xl
                justify-center items-start p-3 sm:p-4 gap-2
                cursor-pointer transition-all duration-300
                hover:border-blue-600 md:hover:-translate-y-2
                ${selected
                    ? "bg-blue-100 border-blue-600"
                    : "bg-[#F8F9FB] border-[#E1E5EA]"
                }
            `}
        >
            <section
                style={{ backgroundColor: bgColor }}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center"
            >
                <Icon style={{ color: textColor }} className="text-xl"/>
            </section>
    
            <section className="flex w-full justify-between gap-2">
                <h1 className="font-semibold text-sm sm:text-base text-black wrap-break-word min-w-0">{area}</h1>
                <GoArrowUpRight className="text-black shrink-0"/>
            </section>
    
            <h2 className="flex text-xs wrap-break-word text-gray-500">
                {questionCount} {questionCount === 1 ? "pergunta" : "perguntas"} · {text}
            </h2>
    
        </main>
    );
}