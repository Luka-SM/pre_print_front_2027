
import Header from "../components/Header";
import { FaArrowRight } from "react-icons/fa6";
import { LuClock4 } from "react-icons/lu";
import { BiCheckCircle } from "react-icons/bi";
import { RxCrossCircled } from "react-icons/rx";
import { IoMdCheckmark } from "react-icons/io";
import { GoTrophy } from "react-icons/go";
import { useNavigate } from "react-router-dom";

export default function Results() {

    const navigate = useNavigate()
    const goHome = () => {
        navigate('/')
    }

    return (
        <main className="bg-white flex flex-col w-full min-h-screen">
            <Header />

            <section className="flex flex-col flex-1 px-80 pt-12 gap-6">

                <button onClick={goHome} className="flex items-center gap-2 text-gray-800 hover:cursor-pointer">
                    <FaArrowRight className="rotate-180" />
                    <p>Voltar ao início</p>
                </button>

                <article className="flex flex-col gap-2 w-full items-center">
                    <h2 className="text-sm font-semibold text-gray-700">DESAFIO CONCLUÍDO · BACK-END</h2>
                    <h1 className="text-4xl font-bold">Cada desafio é uma conquista.</h1>
                    <h2 className="text-md text-gray-500">Vamos ver como você se saiu!</h2>
                </article>

                <article className="flex w-full justify-center">
                    <div className="relative flex items-center justify-center w-36 h-36 border-4 border-gray-300 rounded-full">
                        <p className="text-xl text-gray-500 font-semibold"><strong className="text-5xl font-bold text-black">1</strong>/5</p>
                    </div>
                </article>

                <article className="flex w-full justify-center gap-8">
                    <p className="flex gap-2 items-center"><BiCheckCircle className="text-green-600 text-lg"/> <strong className="font-semibold">1</strong> acertos</p>
                    <p className="flex gap-2 items-center"><RxCrossCircled className="text-red-600 text-lg"/>  <strong className="font-semibold">4</strong> erros</p>
                    <p className="flex gap-2 items-center font-semibold"><LuClock4 className="text-blue-800 text-lg"/> 00:05</p>
                </article>

                <article className="flex w-full justify-center gap-8">
                    <p className="flex gap-2 items-center text-green-600 text-sm"><IoMdCheckmark className="text-lg"/> Seu resultado já está no placar!</p>
                </article>

                <article className="flex w-full justify-center gap-8">
                    <button 
                    onClick={goHome}
                    className="flex justify-center items-center gap-2 bg-blue-700 text-white font-semibold px-6 py-2 text-lg rounded-md hover:scale-105 hover:cursor-pointer hover:bg-blue-800 transition-all duration-300"><GoTrophy className="text-xl"/> Ver placar</button>
                </article>
                
            </section>
        
        </main>
    );
}
