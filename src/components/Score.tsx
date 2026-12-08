export interface User {
    name: string,
    points: number,
}

interface ScoreProps {
    usersList: User[]
}

export default function Score({usersList}: ScoreProps) {

    const area = "Frontend";

    return(
        <main className="bg-gray-600 rounded-lg">
            <section className="bg-black flex justify-between items-center px-4 py-2 rounded-lg">
                <h1 className="text-white font-semibold text-xl">Placar - {area}</h1>
                <div className="bg-gray-700 h-6 w-6"></div>
            </section>

            <section className="flex flex-col py-2 gap-2 px-4 h-60 overflow-y-auto scrollbar-none">
                {usersList.map((user) => (
                    <article className="bg-gray-800 flex justify-between px-4 py-2 text-xl text-white rounded-lg">
                        <h2>{user.name}</h2>
                        <h2>{user.points}/7</h2>    
                    </article>
                ))}
            </section>
        </main>
    )
}