import { useState } from "react";
import QrCodeCard from "./QrCodeCard";
import Score from "./Score";
import ScoreFilter from "./ScoreFilter";
import { LuServer, LuCodeXml, LuBriefcaseBusiness } from "react-icons/lu";
import { FiPenTool } from "react-icons/fi";
import { VscTypeHierarchy } from "react-icons/vsc";
import { BiConversation } from "react-icons/bi";

interface AllScoresProps {
    openPopUp: () => void,
}

export default function AllScores({ openPopUp }: AllScoresProps) {

    const devList = [
        {
            icon: LuServer,
            bgColor: "#E7EEFF",
            textColor: "#456ADC",
            area: "Back-End",
            text: "Por trás de tudo"
        },
        {
            icon: LuCodeXml,
            bgColor: "#DEF2FE",
            textColor: "#007FC8",
            area: "Front-End",
            text: "Ideias na tela"
        },
        {
            icon: FiPenTool,
            bgColor: "#FDECF9",
            textColor: "#BB52A8",
            area: "UX/UI",
            text: "Experiências que importam"
        },
        {
            icon: VscTypeHierarchy,
            bgColor: "#DAF6E9",
            textColor: "#007F56",
            area: "Infraestrutura",
            text: "Conexões que sustentam"
        },
        {
            icon: BiConversation,
            bgColor: "#FFEEDA",
            textColor: "#D05A2E",
            area: "Comunicação",
            text: "Conversas que conectam"
        },
        {
            icon: LuBriefcaseBusiness,
            bgColor: "#F1EBFD",
            textColor: "#8A5FC9",
            area: "Business",
            text: "Estratégia em ação"
        },
    ];

    const scoresByArea = {
        "Back-End": [
            { position: "01", name: "Luka", points: 5, time: "00:49" },
            { position: "02", name: "Matheus", points: 4, time: "01:49" },
            { position: "03", name: "Gabriel", points: 3, time: "02:49" },
            { position: "04", name: "Carlos", points: 2, time: "03:37" },
            { position: "05", name: "Pedro", points: 1, time: "04:49" },
            { position: "06", name: "Pedro", points: 1, time: "04:49" },
            { position: "07", name: "Pedro", points: 1, time: "04:49" },
            { position: "08", name: "Pedro", points: 1, time: "04:49" },
            { position: "09", name: "Pedro", points: 1, time: "04:49" },
            { position: "10", name: "Pedro", points: 1, time: "04:49" },
            { position: "11", name: "Pedro", points: 1, time: "04:49" },
            { position: "12", name: "Pedro", points: 1, time: "04:49" },
            { position: "13", name: "Pedro", points: 1, time: "04:49" },
            { position: "14", name: "Pedro", points: 1, time: "04:49" },
            { position: "15", name: "Pedro", points: 1, time: "04:49" },
            { position: "16", name: "Pedro", points: 1, time: "04:49" },
            { position: "17", name: "Pedro", points: 1, time: "04:49" },
            { position: "18", name: "Pedro", points: 1, time: "04:49" },
        ],

        "Front-End": [
            { position: "01", name: "Ana", points: 5, time: "00:32" },
            { position: "02", name: "Julia", points: 5, time: "00:45" },
            { position: "03", name: "Lucas", points: 4, time: "01:20" },
            { position: "04", name: "Mariana", points: 3, time: "02:10" },
        ],

        "UX/UI": [
            { position: "01", name: "Beatriz", points: 5, time: "00:38" },
            { position: "02", name: "Laura", points: 4, time: "01:12" },
            { position: "03", name: "Sofia", points: 3, time: "02:30" },
        ],

        "Infraestrutura": [
            { position: "01", name: "Rafael", points: 5, time: "00:40" },
            { position: "02", name: "Henrique", points: 4, time: "01:15" },
            { position: "03", name: "Bruno", points: 3, time: "02:05" },
        ],

        "Comunicação": [
            { position: "01", name: "Camila", points: 5, time: "00:29" },
            { position: "02", name: "Amanda", points: 4, time: "01:05" },
        ],

        "Business": [
            { position: "01", name: "Eduardo", points: 5, time: "00:35" },
            { position: "02", name: "Felipe", points: 4, time: "01:18" },
            { position: "03", name: "Isabela", points: 3, time: "02:22" },
        ],
    };

    const totalParticipants = Object.values(scoresByArea).reduce(
        (total, area) => total + area.length,
        0
    );    

    const [selectedArea, setSelectedArea] = useState("Back-End");

    const selectedScore = scoresByArea[selectedArea as keyof typeof scoresByArea];

    return (
        <main className="bg-[#F8F9FB] flex w-full items-start justify-between px-80 pb-8 gap-8">
            <section className="h-180 w-full">

                <ScoreFilter
                    areasList={devList}
                    selectedArea={selectedArea}
                    onSelectArea={setSelectedArea}
                />

                <Score
                    key={selectedArea}
                    area={selectedArea}
                    score={selectedScore}
                />

            </section>

            <QrCodeCard
            quizesDone={totalParticipants}
            openPopUp={openPopUp} />
        </main>
    );
}
