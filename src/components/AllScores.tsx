import { useEffect, useState } from "react";
import QrCodeCard from "./QrCodeCard";
import Score from "./Score";
import ScoreFilter from "./ScoreFilter";
import { LuServer, LuCodeXml, LuBriefcaseBusiness } from "react-icons/lu";
import { FiPenTool } from "react-icons/fi";
import { VscTypeHierarchy } from "react-icons/vsc";
import { BiConversation } from "react-icons/bi";
import {
    getScores,
    type ScoresByArea,
} from "../services/quizService";
import { subscribeToResultChanges, supabase } from "../services/supabase";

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

    const [scoresByArea, setScoresByArea] = useState<ScoresByArea>({});
    const [loading, setLoading] = useState(true);        // só a primeira carga
    const [refreshing, setRefreshing] = useState(false); // atualizações manuais
    const [error, setError] = useState(false);
    const [selectedArea, setSelectedArea] = useState("Back-End");

    // Primeira carga
    useEffect(() => {
        let cancelled = false;

        const loadScores = async (initialLoad = false) => {
            try {
                const data = await getScores();
                if (!cancelled) {
                    setScoresByArea(data);
                    setError(false);
                }
            } catch (err) {
                console.error("Falha ao buscar placar:", err);
                if (!cancelled) setError(true);
            } finally {
                if (initialLoad && !cancelled) setLoading(false);
            }
        };

        void loadScores(true);
        const unsubscribe = subscribeToResultChanges(
            () => void loadScores(),
            (err) => {
                console.error("Falha na conexão em tempo real do placar:", err);
                if (!cancelled) setError(true);
            },
        );

        const pollingInterval = !supabase && !import.meta.env.PROD
            ? window.setInterval(() => void loadScores(), 5000)
            : undefined;

        return () => {
            cancelled = true;
            unsubscribe();
            if (pollingInterval !== undefined) {
                window.clearInterval(pollingInterval);
            }
        };
    }, []);
    

    // Clique no ícone de atualizar
    const handleRefresh = async () => {
        if (refreshing) return;
    
        setRefreshing(true);
        setError(false);
    
        try {
            const data = await getScores();
            setScoresByArea(data);
            setError(false);
        } catch (err) {
            console.error("Falha ao atualizar placar:", err);
            setError(true);
        } finally {
            setRefreshing(false);
        }
    };

    const totalParticipants = Object.values(scoresByArea).reduce(
        (total, area) => total + area.length,
        0
    );

    // Área sem resultados: usa lista vazia em vez de undefined
    const selectedScore = scoresByArea[selectedArea] ?? [];

    return (
        <main className="bg-[#F8F9FB] flex flex-col lg:flex-row w-full items-center lg:items-start justify-between px-4 sm:px-8 md:px-16 lg:px-32 xl:px-80 pb-8 gap-8">
            <section className="h-auto lg:h-180 w-full">
    
                <ScoreFilter
                    areasList={devList}
                    selectedArea={selectedArea}
                    onSelectArea={setSelectedArea}
                />
    
                {loading && (
                    <p className="text-gray-500 mt-4">Carregando placar...</p>
                )}
    
                {!loading && (
                    <>
                        {error && (
                            <p className="text-red-600 mt-4">
                                Não foi possível atualizar o placar.
                            </p>
                        )}
    
                        <Score
                            key={selectedArea}
                            area={selectedArea}
                            score={selectedScore}
                            onRefresh={handleRefresh}
                            refreshing={refreshing}
                        />
                    </>
                )}
    
            </section>
    
            <QrCodeCard
                quizesDone={totalParticipants}
                openPopUp={openPopUp}
            />
        </main>
    );
}