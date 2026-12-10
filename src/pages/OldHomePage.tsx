// import { useState } from 'react'
// import '../App.css'
// import QrCodeCard from '../components/QrCodeCard'
// import Score from '../components/Score'
// import type { User } from "../components/Score"
// import { MdOutlineDesignServices } from "react-icons/md";
// import { TbDeviceDesktopCog } from "react-icons/tb";
// import { BsDatabaseFillGear } from "react-icons/bs";
// import { FaCloud, FaBusinessTime } from "react-icons/fa";
// import { IoPeopleSharp } from "react-icons/io5";
// import type { IconType } from "react-icons";

// interface AreaProps {
//     name: string,
//     chosen: boolean,
//     icon: IconType,
// }

// //passar lógica do menu de escolher area do score pro componente

// export default function OldHomePage() {

//   const users: User[] = [
//     {id: 8,name: "Luka Santos", points: 0},
//     {id: 2,name: "Guilherme Head", points: 6},
//     {id: 5,name: "Jordana Business", points: 3},
//     {id: 4,name: "Gustavo UI/UX", points: 4},
//     {id: 1,name: "Leo Moreno", points: 7},
//     {id: 6,name: "Rafaela P.O.", points: 2},
//     {id: 7,name: "Bruno Presidas", points: 1},
//     {id: 3,name: "Kaique Head", points: 5},
//   ]

//   const [areas, setAreas] = useState<AreaProps[]>([
//     {name: "Frontend", icon: TbDeviceDesktopCog, chosen: false},
//     {name: "Backend", icon: BsDatabaseFillGear, chosen: false},
//     {name: "UI/UX", icon: MdOutlineDesignServices, chosen: false},
//     {name: "Business", icon: FaBusinessTime, chosen: false},
//     {name: "Infra", icon: FaCloud, chosen: false},
//     {name: "Comunicações", icon: IoPeopleSharp, chosen: false},
//   ])

//   const sortedAreas = [...areas].sort((a, b) => (
//     a.name.localeCompare(b.name, "pt-BR")
//   )) 

//   const [chooseOpen, setChooseOpen] = useState(false)
//   const close = () => {
//     setChooseOpen(false)
//     setAreaOpen(false)
//   }

//   const [areaOpen, setAreaOpen] = useState(false)

//   return (
//     <main className='relative bg-linear-to-r from-blue-900 to-red-900 w-full min-h-screen flex flex-col justify-center items-center gap-6 md:gap-12'>
       
//        <section onClick={close} className={`${chooseOpen || areaOpen ? `inset-0 bg-black/70 z-1` : `-z-1`} absolute transition-all duration-300`}></section>
       
//        <section className={`${chooseOpen ? `bg-black z-2 flex flex-col w-80 h-100 rounded-xl justify-center items-center` : `-z-1`} absolute gap-4 transition-all duration-300`}>
//             <h2 className='text-white font-semibold text-2xl'>Escolha seu Quiz!</h2>

//             <article className='flex flex-col gap-2'>
//                 {sortedAreas.map((area) => {
//                     const Icon = area.icon;

//                     return (
//                         <div className={`${area.chosen ? `bg-gray-700` : `bg-gray-900`} flex w-60 items-center justify-between text-white text-lg py-2 px-4 font-semibold rounded-lg hover:bg-gray-700 hover:cursor-pointer hover:scale-105 transition-all duration-300`}>
//                             <h3>{area.name}</h3>
//                             <Icon className='text-white'/>
//                         </div>
//                     )
//                 })}
//             </article>
//        </section>

//        <section className={`${areaOpen ? `bg-black z-2 flex flex-col w-80 h-100 rounded-xl justify-center items-center` : `-z-1`} absolute gap-4 transition-all duration-300`}>
//             <h2 className='text-white font-semibold text-2xl'>Qual placar mostrar?</h2>

//             <article className='flex flex-col gap-2'>
//                 {sortedAreas.map((area) => {
//                     const Icon = area.icon;

//                     return (
//                         <div className={`${area.chosen ? `bg-gray-700` : `bg-gray-900`} flex w-60 items-center justify-between text-white text-lg py-2 px-4 font-semibold rounded-lg hover:bg-gray-700 hover:cursor-pointer hover:scale-105 transition-all duration-300`}>
//                             <h3>{area.name}</h3>
//                             <Icon className='text-white'/>
//                         </div>
//                     )
//                 })}
//             </article>
//        </section>
       
//        <h1 className='mt-4 text-2xl md:text-5xl font-bold text-white'>Quiz Dev Community Mauá</h1>

//        <section className='flex flex-col md:flex-row gap-12 mb-4'>
//             <article className='flex flex-col gap-6'>
//                 <QrCodeCard></QrCodeCard>

//                 <button onClick={() => setChooseOpen(true)} className='bg-black w-full py-2 text-xl font-semibold text-white rounded-full hover:cursor-pointer hover:scale-110 transition-transform duration-300'>Participar</button>
//             </article>
            
//             <Score 
//             usersList={users}
//             />
//        </section>
//     </main>
//   )
// }
