// import { FaTrophy } from "react-icons/fa";
// import { IoMenuSharp } from "react-icons/io5";

// export interface User {
//     id: number,
//     name: string,
//     points: number,
// }

// //id pode ser list.lenght?

// interface ScoreProps {
//     usersList: User[]
// }

// export default function OldLukaScore({usersList}: ScoreProps) {

//     const sortedUsers = usersList.sort((a, b) => b.points - a.points);
//     const area = "Frontend";

//     return(
//         <main className="bg-gray-600 rounded-lg md:w-100">
//             <section className="bg-black flex justify-between items-center pl-6 pr-4 py-2 rounded-lg">
//                 <h1 className="text-white font-semibold text-xl">Placar - {area}</h1>
//                 <IoMenuSharp className="text-gray-500 text-3xl hover:cursor-pointer hover:scale-110 transition-transform duration-300"/>
//             </section>

//             <section className="flex flex-col pt-2 pb-4 gap-2 px-4 h-92 overflow-y-auto scrollbar-none">
//                 {sortedUsers.map((user, index) => (
//                     <article key={String(user.id)} className="bg-gray-800 flex justify-between px-4 py-2 text-xl text-white rounded-lg">
//                         <div className="flex items-center gap-2">
//                             <h2>{user.name}</h2>
//                             {index === 0 ? <FaTrophy className="text-yellow-600"/> : ``}
//                         </div>
//                         <h2>{user.points}/7</h2>    
//                     </article>
//                 ))}
//             </section>
//         </main>
//     )
// }