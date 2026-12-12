import { useEffect, useState } from "react";
import QrCodeCard from "./QrCodeCard";
import Score from "./Score";
import ScoreFilter from "./ScoreFilter";
import { LuServer, LuCodeXml, LuBriefcaseBusiness } from "react-icons/lu";
import { FiPenTool } from "react-icons/fi";
import { VscTypeHierarchy } from "react-icons/vsc";
import { BiConversation } from "react-icons/bi";
import { getScores, type ScoresByArea } from "../services/quizService";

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

    // Dados vindos do backend (antes era o objeto fixo scoresByArea)
    const [scoresByArea, setScoresByArea] = useState<ScoresByArea>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [selectedArea, setSelectedArea] = useState("Back-End");

    // Busca o placar uma vez, quando o componente aparece
    useEffect(() => {
        getScores()
            .then((data) => setScoresByArea(data))
            .catch((err) => {
                console.error("Falha ao buscar placar:", err);
                setError(true);
            })
            .finally(() => setLoading(false));
    }, []);

    const totalParticipants = Object.values(scoresByArea).reduce(
        (total, area) => total + area.length,
        0
    );

    // Área sem resultados ainda: usa lista vazia em vez de undefined
    const selectedScore = scoresByArea[selectedArea] ?? [];

    return (
        <main className="bg-[#F8F9FB] flex w-full items-start justify-between px-80 pb-8 gap-8">
            <section className="h-180 w-full">

                <ScoreFilter
                    areasList={devList}
                    selectedArea={selectedArea}
                    onSelectArea={setSelectedArea}
                />

                {loading && <p className="text-gray-500 mt-4">Carregando placar...</p>}

                {error && (
                    <p className="text-red-600 mt-4">Não foi possível carregar o placar.</p>
                )}

                {!loading && !error && (
                    <Score
                        key={selectedArea}
                        area={selectedArea}
                        score={selectedScore}
                    />
                )}

            </section>

            <QrCodeCard
                quizesDone={totalParticipants}
                openPopUp={openPopUp}
            />
        </main>
    );
}