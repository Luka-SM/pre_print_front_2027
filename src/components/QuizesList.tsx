
import { LuServer, LuCodeXml, LuBriefcaseBusiness } from "react-icons/lu";
import { FiPenTool } from "react-icons/fi";
import { VscTypeHierarchy } from "react-icons/vsc";
import { BiConversation } from "react-icons/bi";
import QuizCardBottomList from "./QuizCardBottomList";

interface QuizesListProps {
    openPopUp: (area: string) => void;
    selectedArea: string | null;
}

export default function QuizesList({ openPopUp, selectedArea }: QuizesListProps) {

    const devList = [
        {icon: LuServer, bgColor: "#E7EEFF", textColor: "#456ADC", area: "Back-End", text: "Por trás de tudo"},
        {icon: LuCodeXml, bgColor: "#DEF2FE", textColor: "#007FC8", area: "Front-End", text: "Ideias na tela"},
        {icon: FiPenTool, bgColor: "#FDECF9", textColor: "#BB52A8", area: "UX/UI", text: "Experiências que importam"},
        {icon: VscTypeHierarchy, bgColor: "#DAF6E9", textColor: "#007F56", area: "Infraestrutura", text: "Conexões que sustentam"},
        {icon: BiConversation, bgColor: "#FFEEDA", textColor: "#D05A2E", area: "Comunicação", text: "Conversas que conectam"},
        {icon: LuBriefcaseBusiness, bgColor: "#F1EBFD", textColor: "#8A5FC9", area: "Business", text: "Estratégia em ação"},
    ];

    return (
        <main className="bg-[#F8F9FB] w-full grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 items-start px-4 sm:px-8 md:px-16 lg:px-32 xl:px-80 gap-3 sm:gap-4 pt-6 pb-8">
    
            {devList.map((area) => {
                const Icon = area.icon;
    
                return (
                    <QuizCardBottomList
                        key={area.area}
                        Icon={Icon}
                        bgColor={area.bgColor}
                        textColor={area.textColor}
                        area={area.area}
                        text={area.text}
                        selected={selectedArea === area.area}
                        onClick={() => openPopUp(area.area)}
                    />
                );
            })}
    
        </main>
    );
}
