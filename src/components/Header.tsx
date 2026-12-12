import logo from "../assets/images/dev_logo_pre_print_2027.jpeg"

export default function Header() {
    return (
        <main className="bg-[#F8F9FB] flex w-full h-20 items-center justify-between px-4 sm:px-8 md:px-16 lg:px-32 xl:px-80">
            <section className="flex gap-6 items-center">
                <article className="flex gap-3 sm:gap-4">
                    <img src={logo} className="bg-cover h-10 w-10 sm:h-12 sm:w-12 rounded-lg" alt="Logo Dev"/>
                    <div className="flex flex-col justify-center">
                        <h1 className="font-semibold text-sm sm:text-base">Dev Community</h1>
                        <h2 className="hidden sm:block text-xs text-gray-700">MAUÁ · CONECTANDO TALENTOS</h2>
                    </div>
                </article>
    
                <h2 className="hidden md:block px-6 border-l border-gray-300 h-fit text-gray-500">Quiz da comunidade</h2>
            </section>
    
            <section className="flex gap-2 items-center">
                <div className="bg-green-200 h-4 w-4 rounded-full flex items-center justify-center">
                    <div className="bg-green-700 h-2 w-2 rounded-full"></div>
                </div>
                <h2 className="text-gray-600 text-sm sm:text-base">Ao vivo</h2>
            </section>
        </main>
    );
}