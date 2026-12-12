export default function ScoreTitle () {
    return (
        <main className="bg-[#F8F9FB] flex flex-col sm:flex-row w-full items-start sm:items-center justify-between px-4 sm:px-8 md:px-16 lg:px-32 xl:px-80 pt-8 gap-3">
            <section className="flex flex-col gap-2">
                <h2 className="text-xs text-gray-600 font-semibold">CADA ACERTO CONTA</h2>
                <h1 className="text-2xl sm:text-3xl font-semibold text-black">Placar da comunidade</h1>
            </section>
    
            <section className="flex gap-2 items-center">
                <div className="bg-green-200 h-4 w-4 rounded-full flex items-center justify-center">
                    <div className="bg-green-700 h-2 w-2 rounded-full"></div>
                </div>
                <h2 className="text-gray-600 text-xs">Atualizado em tempo real</h2>
            </section>
        </main>
    );
} 