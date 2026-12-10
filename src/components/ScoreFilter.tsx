import { LuServer, LuCodeXml, LuBriefcaseBusiness } from "react-icons/lu";
import { FiPenTool } from "react-icons/fi";
import { VscTypeHierarchy } from "react-icons/vsc";
import { BiConversation } from "react-icons/bi";


export default function ScoreFilter() {

    const devList = [
        {icon: LuServer, bgColor: "#E7EEFF", textColor: "#456ADC", area: "Back-End", text: "Por trás de tudo"},
        {icon: LuCodeXml, bgColor: "#DEF2FE", textColor: "#007FC8", area: "Front-End", text: "Ideias na tela"},
        {icon: FiPenTool, bgColor: "#FDECF9", textColor: "#BB52A8", area: "UX/UI", text: "Experiências que importam"},
        {icon: VscTypeHierarchy, bgColor: "#DAF6E9", textColor: "#007F56", area: "Infraestrutura", text: "Conexões que sustentam"},
        {icon: BiConversation, bgColor: "#FFEEDA", textColor: "#D05A2E", area: "Comunicação", text: "Conversas que conectam"},
        {icon: LuBriefcaseBusiness, bgColor: "#F1EBFD", textColor: "#8A5FC9", area: "Business", text: "Estratégia em ação"},
    ]

    return(
        <main className="bg-[#F8F9FB] w-full flex justify-between pt-4 border-b border-gray-300">
            {devList.map((area) => {
                const Icon = area.icon;

                return(
                    <section className="flex flex-1 gap-2 justify-center items-center py-4 px-4 text-lg hover:cursor-pointer hover:bg-blue-100 ">
                        <Icon style={{color: area.textColor}}/>
                        <h1 className="text-gray-500">{area.area}</h1>
                    </section>
                )
            })}
        </main>
    )
}