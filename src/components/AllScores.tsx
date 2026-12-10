import QrCodeCard from "./QrCodeCard";
import Score from "./Score";
import ScoreFilter from "./ScoreFilter";

interface AllScoresProps {
    openPopUp: () => void,
}

export default function AllScores({ openPopUp }: AllScoresProps) {
    return(
        <main className="bg-[#F8F9FB] flex w-full items-start justify-between px-80 pb-8 gap-8">
            <section className="h-180 w-full">
                <ScoreFilter></ScoreFilter>
                <Score></Score>
            </section>

            <QrCodeCard openPopUp={openPopUp}></QrCodeCard>
        </main>
    )
}