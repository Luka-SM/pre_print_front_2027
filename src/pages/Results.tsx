import { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import { FaArrowRight } from "react-icons/fa6";
import { LuClock4 } from "react-icons/lu";
import { BiCheckCircle } from "react-icons/bi";
import { RxCrossCircled } from "react-icons/rx";
import { IoMdCheckmark } from "react-icons/io";
import { GoTrophy } from "react-icons/go";
import { Navigate, useNavigate, useLocation } from "react-router-dom";
import { saveQuizResult } from "../services/quizService";

export default function Results() {
    const navigate = useNavigate();
    const location = useLocation();

    const goHome = () => {
        navigate("/");
    };

    const state = location.state;

    // 1) O estado do envio (começa como "saving")
    const [status, setStatus] = useState<"saving" | "saved" | "error">("saving");

    // Evita enviar duas vezes (StrictMode executa efeitos 2x em desenvolvimento)
    const hasSent = useRef(false);

    // 2) O envio acontece uma vez, quando a página abre
    useEffect(() => {
        if (!state || hasSent.current) return;
        hasSent.current = true;

        saveQuizResult({
            name: state.name,
            area: state.area,
            questions: state.questions,
            correctAnswers: state.correctAnswers,
            time: state.time,
        })
            .then(() => setStatus("saved"))
            .catch((error) => {
                console.error("Falha ao salvar resultado:", error);
                setStatus("error");
            });
    }, [state]);

    // Só depois dos hooks vem o retorno condicional
    if (!state) {
        return <Navigate to="/" replace />;
    }

    const { area, name, questions, correctAnswers, time } = state;

    const areaName = (area ?? "").toUpperCase();
    const numberOfErrors = questions - correctAnswers;
    const minimumGood = (30 * questions) / 100;
    const excelent = (80 * questions) / 100;

    return (
        <main className="bg-white flex flex-col w-full min-h-screen">
            <Header />
    
            <section className="flex flex-col flex-1 px-4 sm:px-8 md:px-16 lg:px-32 xl:px-80 pt-6 sm:pt-12 pb-8 gap-5 sm:gap-6">
    
                <button onClick={goHome} className="flex items-center gap-2 text-gray-800 hover:cursor-pointer">
                    <FaArrowRight className="rotate-180" />
                    <p>Voltar ao início</p>
                </button>
    
                <article className="flex flex-col gap-2 w-full items-center text-center">
                    <h2 className="text-xs sm:text-sm font-semibold text-gray-700">DESAFIO CONCLUÍDO · {areaName}</h2>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Cada desafio é uma conquista.</h1>
                    {correctAnswers < minimumGood ? (
                        <h2 className="text-sm sm:text-base text-gray-500">Mais sorte na próxima vez!</h2>
                    ) : correctAnswers < excelent ? (
                        <h2 className="text-sm sm:text-base text-gray-500">Vamos ver como você se saiu!</h2>
                    ) : (
                        <h2 className="text-sm sm:text-base text-gray-500 wrap-break-word">Boa, {name}! Dá uma olhada no seu resultado:</h2>
                    )}
                </article>
    
                <article className="flex w-full justify-center">
                    <div className={`
                    ${correctAnswers < minimumGood ? `border-yellow-400` : correctAnswers < excelent ? `border-blue-400` : `border-green-400`}
                    relative flex items-center justify-center w-32 h-32 sm:w-36 sm:h-36 border-4 rounded-full`}>
                        <p className="text-xl text-gray-500 font-semibold">
                            <strong className="text-4xl sm:text-5xl font-bold text-black">{correctAnswers}</strong>/{questions}
                        </p>
                    </div>
                </article>
    
                <article className="flex flex-wrap w-full justify-center gap-4 sm:gap-8">
                    <p className="flex gap-2 items-center">
                        <BiCheckCircle className="text-green-600 text-lg" />
                        <strong className="font-semibold">{correctAnswers}</strong> acertos
                    </p>
                    <p className="flex gap-2 items-center">
                        <RxCrossCircled className="text-red-600 text-lg" />
                        <strong className="font-semibold">{numberOfErrors}</strong> erros
                    </p>
                    <p className="flex gap-2 items-center font-semibold">
                        <LuClock4 className="text-blue-800 text-lg" /> {time}
                    </p>
                </article>
    
                {/* 3) A mensagem agora depende do status */}
                <article className="flex w-full justify-center gap-8 text-center">
                    {status === "saving" && (
                        <p className="text-gray-500 text-sm">Salvando seu resultado...</p>
                    )}
    
                    {status === "saved" && (
                        <p className="flex gap-2 items-center text-green-600 text-sm">
                            <IoMdCheckmark className="text-lg shrink-0" /> Seu resultado já está no placar!
                        </p>
                    )}
    
                    {status === "error" && (
                        <p className="flex gap-2 items-center text-red-600 text-sm">
                            <RxCrossCircled className="text-lg shrink-0" /> Não foi possível salvar seu resultado.
                        </p>
                    )}
                </article>
    
                <article className="flex w-full justify-center gap-8">
                    <button
                        onClick={goHome}
                        className="flex justify-center items-center gap-2 bg-blue-700 text-white font-semibold px-6 py-2 text-base sm:text-lg rounded-md md:hover:scale-105 hover:cursor-pointer hover:bg-blue-800 transition-all duration-300"
                    >
                        <GoTrophy className="text-xl" /> Ver placar
                    </button>
                </article>
    
            </section>
        </main>
    );
}