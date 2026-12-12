import { RiCodeSSlashFill } from "react-icons/ri";
import { LuClock3, LuUsers } from "react-icons/lu";
import { PiLightning } from "react-icons/pi";


export default function BlueLane() {
    return (
        <main className="bg-[#0E1626] flex flex-col md:flex-row w-full items-start md:items-center justify-between px-4 sm:px-8 md:px-16 lg:px-32 xl:px-80 py-8 md:py-12 gap-8">
            <section className="flex flex-col gap-4 md:gap-6">
                <article className="flex gap-2">
                    <PiLightning className="text-gray-300 shrink-0"/>
                    <h3 className="text-gray-300 text-xs sm:text-sm">O DESAFIO É SEU. A COMUNIDADE É NOSSA.</h3>
                </article>
    
                <article className="flex items-end gap-1">
                    <h1 className="text-white font-bold text-3xl sm:text-4xl lg:text-5xl">Quiz Dev Community</h1>
                    <div className="bg-red-400 h-1.5 w-1.5 mb-0.5"></div>
                </article>
    
                <h3 className="text-gray-300 text-sm md:text-base">Conhecimento que conecta. Um desafio de cada vez.</h3>
    
                <article className="flex flex-wrap gap-3 sm:gap-6">
                    <div className="flex gap-2 items-center">
                        <LuUsers className="text-gray-100"/>
                        <h3 className="text-white font-semibold text-sm">6 áreas de conhecimento</h3>
                    </div>
    
                    <div className="flex gap-2 items-center">
                        <LuClock3 className="text-gray-100"/>
                        <h3 className="text-white font-semibold text-sm">No seu ritmo</h3>
                    </div>
                </article>
    
            </section>
    
            <section className="flex gap-4 md:gap-8 items-center">
                <RiCodeSSlashFill className="text-red-400 h-16 w-16 sm:h-24 sm:w-24 md:h-32 md:w-32 shrink-0"/>
    
                <article className="flex flex-col h-fit gap-2">
                    <h2 className="text-white font-semibold text-lg md:text-xl md:w-50 wrap-break-word">Aprenda. Conecte. Supere.</h2>
                    <h3 className="text-gray-400 text-sm md:text-base">Esse é o nosso código.</h3>
                </article>
            </section>
        </main>
    );
}