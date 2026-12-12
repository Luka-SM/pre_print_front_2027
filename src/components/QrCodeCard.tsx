import { FaArrowRight } from "react-icons/fa6";
import { LuUsers, LuQrCode } from "react-icons/lu";

interface QrCodeCardProps {
    openPopUp: () => void,
    quizesDone: number
}

export default function QrCodeCard({ openPopUp, quizesDone }: QrCodeCardProps) {

    return (
        <main className="bg-[#0E1626] w-full max-w-md lg:w-80 py-6 px-4 sm:px-8 rounded-2xl flex flex-col justify-center items-center gap-6">
            <section className="flex flex-col gap-2 items-center text-center">
                <LuQrCode className="text-[#1565EF] text-2xl"/>
                <h1 className="text-white font-semibold text-xl sm:text-2xl">Seu próximo desafio</h1>
    
                <div className="flex flex-col items-center">
                    <p className="text-gray-400">Um pouco de curiosidade.</p>
                    <p className="text-gray-400">Uma nova conquista.</p>
                </div>
            </section>
    
            <section className="bg-white w-48 h-48 sm:w-60 sm:h-60 rounded-2xl"></section>
    
            <p className="text-gray-400 text-xs">Aponte a câmera e entre no jogo</p>
    
            <section className="flex w-full gap-2 items-center">
                <hr className="text-gray-600 flex-1 h-1"/>
                <p className="text-gray-400 text-xs">OU PARTICIPE POR AQUI</p>
                <hr className="text-gray-600 flex-1 h-1"/>
            </section>
    
            <button onClick={openPopUp} className="flex gap-2 text-white w-full bg-blue-600 py-2 rounded-lg items-center justify-center hover:cursor-pointer hover:scale-105 hover:bg-blue-700 transition-all duration-300">
                <p className="font-semibold text-lg">Responder quiz</p>
                <FaArrowRight className="text-white"/>
            </button>
    
            <section className="flex gap-2 items-center">
                <LuUsers className="text-gray-400"/>
                <p className="text-gray-400 text-xs">{quizesDone} desafios concluídos</p>
            </section>
        </main>
    );
}