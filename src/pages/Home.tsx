import { useState } from "react";
import AllScores from "../components/AllScores";
import BlueLane from "../components/BlueLane";
import Header from "../components/Header";
import QuizesList from "../components/QuizesList";
import QuizesTitle from "../components/QuizesTitle";
import ScoreTitle from "../components/ScoreTitle";
import QuizPopUp from "../components/QuizPopUp";

export default function Home() {

    const [popUpOpen, setPopUpOpen] = useState(false)
    const openPopUp = () => {
        setPopUpOpen(true)
    }
    const closePopUp = () => {
        setPopUpOpen(false)
    }

    return(
        <main className="relative bg-white w-full min-h-screen flex flex-col items-center justify-center overflow-y-auto scrollbar-none">
            
            <section onClick={closePopUp} className={`${popUpOpen ? `bg-black/40 backdrop-blur-sm z-1 ` : `-z-1`} absolute inset-0 w-full min-h-screen transition-all duration-300`}></section>

            <QuizPopUp
            close={closePopUp}
            open={popUpOpen}
            />
            
            <Header></Header>
            <BlueLane></BlueLane>
            <section className="bg-linear-to-r from-[#1565EF] to-[#FB605F] p-0.5 w-full"></section>
            <ScoreTitle></ScoreTitle>
            <AllScores openPopUp={openPopUp}></AllScores>
            <QuizesTitle></QuizesTitle>
            <QuizesList></QuizesList>
        </main>
    )
}