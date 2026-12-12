
import { useState } from "react";
import AllScores from "../components/AllScores";
import BlueLane from "../components/BlueLane";
import Header from "../components/Header";
import QuizesList from "../components/QuizesList";
import QuizesTitle from "../components/QuizesTitle";
import ScoreTitle from "../components/ScoreTitle";
import QuizPopUp from "../components/QuizPopUp";



export default function Home() {

    const [popUpOpen, setPopUpOpen] = useState(false);
    const [selectedArea, setSelectedArea] = useState<string | null>(null);

    const openPopUp = (area?: string) => {
        setSelectedArea(area ?? null);
        setPopUpOpen(true);
    };

    const closePopUp = () => {
        setPopUpOpen(false);
    };

    return (
        <main className="relative bg-white w-full min-h-screen flex flex-col items-center overflow-y-auto overflow-x-hidden scrollbar-none">
    
            <section
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${popUpOpen ? "opacity-100 z-40 pointer-events-auto" : "opacity-0 -z-10 pointer-events-none"}`}
            />
    
            <QuizPopUp
                close={closePopUp}
                open={popUpOpen}
                selectedArea={selectedArea}
                onSelectArea={setSelectedArea}
            />
    
            <Header />
            <BlueLane />
            <section className="bg-linear-to-r from-[#1565EF] to-[#FB605F] p-0.5 w-full" />
            <ScoreTitle />
    
            <AllScores
                openPopUp={() => openPopUp()}
            />
    
            <QuizesTitle />
    
            <QuizesList
                openPopUp={openPopUp}
                selectedArea={selectedArea}
            />
    
        </main>
    );
}
