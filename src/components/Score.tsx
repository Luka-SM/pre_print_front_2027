import { LuClock3, LuRefreshCw  } from "react-icons/lu";
import { FaArrowRight } from "react-icons/fa6";
import { GoTrophy } from "react-icons/go";

export default function Score() {

    const list = [
        {position: "01", name: "Luka", points: 5, time: "00:49"},
        {position: "02", name: "Aadasd", points: 4, time: "01:49"},
        {position: "03", name: "Bgfdgd", points: 3, time: "02:49"},
        {position: "04", name: "Cdssds", points: 2, time: "00:37"},
        {position: "05", name: "Derwerw", points: 1, time: "10:49"},
        {position: "06", name: "Egdfgdg", points: 5, time: "16:49"},
        {position: "07", name: "Fjghjgj", points: 4, time: "04:53"},
        {position: "08", name: "Gnbvnvn", points: 3, time: "00:25"},
        {position: "09", name: "Htyrr", points: 2, time: "00:58"},
        {position: "10", name: "Irewr", points: 1, time: "04:39"},
        {position: "11", name: "Jsdf", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
        {position: "12", name: "Kwqwq", points: 1, time: "04:39"},
    ]

//Seja a primeira pessoa a deixar sua marca no quiz de Back-End. Fazer "Back-end" ficar dinamico com base no filtro
//Fazer tratamento para caso a pessoa queira repetir o quiz ou caso duas pessoas tenham o mesmo nome

    return(
        <main className="flex flex-col">
            <section className="flex justify-between items-center py-4">
                <article className="flex gap-2 items-center font-semibold text-lg">
                    <GoTrophy className="text-blue-700 text-xl"/>
                    <h1>Ranking · Backend</h1>
                </article>

                <article className="flex gap-4 items-center text-gray-500">
                    <p>0 participações</p>
                    <LuRefreshCw className="hover:scale-120 hover:cursor-pointer hover:text-gray-800 transition-all duration-200"/>
                </article>
            </section>
            
            <section className="flex flex-col w-full h-full">
                <article className="bg-[#EBEFF4] flex w-full justify-between px-4 py-2 text-[#6C727E] text-md">
                    <div className="flex gap-12">
                        <p className="w-8">POS.</p>
                        <p className="w-100">PARTICIPANTE</p>
                    </div>

                    <div className="flex gap-28">
                        <p className="w-20 text-center">ACERTOS</p>
                        <p className="w-16 text-center">TEMPO</p>
                    </div>
                </article>

                <article className="flex flex-col items-center h-140 w-full overflow-y-auto scrollbar-none">
                    {list.length > 1 ?
                        list.map((user) =>{ 
                            
                            const shortName = user.name.slice(0, 2).toUpperCase();

                            return (
                            <article key={user.name} className="flex w-full justify-between px-4 py-4 text-[#6C727E] text-md border-b border-gray-200">
                                <div className="flex gap-12">
                                    <p className="w-8 text-center">{user.position}</p>
                                    <div className="flex gap-2 items-center">
                                        <p className="bg-gray-200 text-gray-800 p-1.5 rounded-full text-xs">{shortName}</p>
                                        <p className="w-100 text-start font-semibold">{user.name}</p>
                                    </div>
                                </div>

                                <div className="flex gap-28">
                                    <p className="w-20 text-center">{user.points}/5</p>
                                    <p className="w-16 text-center">{user.time}</p>
                                </div>
                            </article>
                        )})
                    : 
                        <div className="flex flex-col items-center w-80 pt-40 gap-4">
                            <div className="flex flex-col items-center gap-2">
                                <div className="rounded-full bg-blue-100 w-16 h-16 flex justify-center items-center text-3xl text-blue-600"><GoTrophy/></div>
                                <p className="font-semibold">O primeiro lugar está esperando!</p>
                                <p className="text-center text-gray-500">Seja a primeira pessoa a deixar sua marca no quiz de Back-End.</p>
                            </div>

                            <button className="flex gap-2 items-center text-blue-600 hover:underline hover:cursor-pointer">
                                <p>Aceitar o desafio</p>
                                <FaArrowRight></FaArrowRight>
                            </button>
                        </div>
                    }
                </article>
            </section>

            <section className="flex items-center gap-2 text-xs text-gray-500 pt-2 z-19">
                <LuClock3 />
                <p>Em caso de empate, o menor tempo ganha.</p>
            </section>
        </main>
    )
}