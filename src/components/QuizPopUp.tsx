import { FaArrowRight } from "react-icons/fa6";
import QuizCard from "./QuizCard";
import { LuServer, LuCodeXml, LuBriefcaseBusiness } from "react-icons/lu";
import { FiPenTool } from "react-icons/fi";
import { VscTypeHierarchy } from "react-icons/vsc";
import { BiConversation } from "react-icons/bi";
import { IoClose } from "react-icons/io5";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getQuestionCount } from "../data/quizData";

interface QuizPopUpProps {
    close: () => void,
    open: boolean,
    selectedArea: string | null,
    onSelectArea: (area: string) => void,
}

export default function QuizPopUp({ close, open, selectedArea, onSelectArea }: QuizPopUpProps) {
    
    const navigate = useNavigate()

    const handleStartQuiz = () => {
        if (!selectedArea || inputName.trim() === "") return;
    
        navigate("/quiz-page", {
            state: {
                area: selectedArea,
                name: inputName
            }
        });
    };
    

    const devList = [
        {icon: LuServer, bgColor: "#E7EEFF", textColor: "#456ADC", area: "Back-End", text: "Por trás de tudo"},
        {icon: LuCodeXml, bgColor: "#DEF2FE", textColor: "#007FC8", area: "Front-End", text: "Ideias na tela"},
        {icon: FiPenTool, bgColor: "#FDECF9", textColor: "#BB52A8", area: "UX/UI", text: "Experiências que importam"},
        {icon: VscTypeHierarchy, bgColor: "#DAF6E9", textColor: "#007F56", area: "Infraestrutura", text: "Conexões que sustentam"},
        {icon: BiConversation, bgColor: "#FFEEDA", textColor: "#D05A2E", area: "Comunicação", text: "Conversas que conectam"},
        {icon: LuBriefcaseBusiness, bgColor: "#F1EBFD", textColor: "#8A5FC9", area: "Business", text: "Estratégia em ação"},
    ];

    const [inputName, setInputName] = useState("");
    

    const handleInputName = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputName(e.target.value);
    };

    

    // Verifica se o formulário está preenchido
    const isFormValid = inputName.trim() !== "" && selectedArea !== null;

    const handleClose = () => {
        close();
    
        setTimeout(() => {
            setInputName("");
        }, 300);
    };

    return (
        <main className={`
            fixed inset-0 flex items-center justify-center p-2 sm:p-4
            transition-all duration-300
            ${open
                ? "z-50 opacity-100 pointer-events-auto"
                : "-z-10 opacity-0 pointer-events-none"
            }`}>
    
            <section className="
                bg-[#F8F9FB] flex flex-col px-4 sm:px-6 pt-4 pb-6 sm:pb-10
                w-full max-w-200 max-h-[90dvh]
                overflow-y-auto scrollbar-none
                rounded-xl gap-4 sm:gap-6 shadow-xl
            ">
    
                <section>
                    <p className="w-full flex justify-end">
                        <IoClose
                            onClick={handleClose}
                            className="text-3xl text-gray-500 hover:cursor-pointer hover:text-gray-800 transition-colors duration-200"
                        />
                    </p>
    
                    <p className="text-gray-800 text-xs font-semibold">UM NOVO DESAFIO</p>
                    <h1 className="text-2xl sm:text-3xl font-bold">Qual é a sua área?</h1>
                    <p className="text-gray-500 text-sm sm:text-base">Escolha seu desafio e faça parte do placar.</p>
                </section>
    
    
                <section className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                    {devList.map((area) => {
                        const Icon = area.icon;
    
                        return (
                            <QuizCard
                                key={area.area}
                                Icon={Icon}
                                bgColor={area.bgColor}
                                textColor={area.textColor}
                                area={area.area}
                                text={area.text}
                                questionCount={getQuestionCount(area.area)}
                                selected={selectedArea === area.area}
                                onSelect={() => onSelectArea(area.area)}
                            />
                        );
                    })}
                </section>
    
    
                <section className="flex flex-col gap-2">
                    <p className="font-semibold">Seu nome no placar</p>
    
                    <input
                        type="text"
                        value={inputName}
                        onChange={handleInputName}
                        maxLength={60}
                        className="bg-[#F8F9FB] rounded-md px-4 py-2 border border-gray-300 focus:outline-blue-600 placeholder:text-gray-400"
                        placeholder="Como podemos te chamar?"
                    />
    
                    <p className="text-gray-500 text-xs">
                        Seu nome e resultado aparecerão no placar público.
                    </p>
                </section>
    
                <button
                    disabled={!isFormValid}
                    onClick={handleStartQuiz}
                    className={`
                        flex gap-2 text-white w-full py-3 rounded-lg
                        items-center justify-center transition-all duration-300
                        ${isFormValid
                            ? "bg-blue-600 hover:cursor-pointer md:hover:scale-103 hover:bg-blue-700"
                            : "bg-blue-300 cursor-not-allowed"
                        }
                    `}
                >
                    <p className="font-semibold text-lg">Começar quiz</p>
                    <FaArrowRight className="text-white"/>
                </button>
    
            </section>
        </main>
    );
}
