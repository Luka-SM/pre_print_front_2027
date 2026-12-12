import { LuClock4 } from "react-icons/lu";

interface TimerProps {
    seconds: number;
}

export function Timer({ seconds }: TimerProps) {
    const formatTime = (totalSeconds: number) => {
        const minutes = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    };

    return (
        <main className="bg-[#F8F9FB] flex gap-2 h-fit items-center border rounded-md px-3 sm:px-4 py-2 text-base sm:text-lg font-semibold">
            <LuClock4 />
            {formatTime(seconds)}
        </main>
    );
}