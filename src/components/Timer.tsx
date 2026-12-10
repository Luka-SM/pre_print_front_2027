import { useEffect, useState } from "react";
import { LuClock4 } from "react-icons/lu";

export function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const formatTime = (totalSeconds: number) => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    };

    return (
        <main className="bg-[#F8F9FB] flex gap-2 h-fit items-center border rounded-md px-4 py-2 text-lg font-semibold">
            <LuClock4 />
            {formatTime(seconds)}
        </main>
    );
}
