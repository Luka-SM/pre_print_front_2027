export default function ScoreTitle () {
    return(
        <main className="bg-[#F8F9FB] flex w-full items-center justify-between px-80 pt-8">
            <section className="flex flex-col gap-2">
                <h2 className="text-xs text-gray-600 font-semibold">CADA ACERTO CONTA</h2>
                <h1 className="text-3xl font-semibold text-black">Placar da comunidade</h1>
            </section>

            <section className="flex gap-2 items-center">
                <div className="bg-green-200 h-4 w-4 rounded-full flex items-center justify-center">
                    <div className="bg-green-700 h-2 w-2 rounded-full"></div>
                </div>
                <h2 className="text-gray-600 text-xs">Atualizado em tempo real</h2>
            </section>
        </main>
    )
} 