import './App.css'
import QrCodeCard from './components/QrCodeCard'
import Score from './components/Score'
import type { User } from "./components/Score"

export default function App() {

  const users: User[] = [
    {name: "Leo Moreno", points: 7},
    {name: "Guilherme Head", points: 6},
    {name: "Kaique Head", points: 5},
    {name: "Gustavo UI/UX", points: 4},
    {name: "Jordana Business", points: 3},
    {name: "Rafaela P.O.", points: 2},
    {name: "Bruno Presidas", points: 1},
    {name: "Luka Santos", points: 0},
  ]

  return (
    <main className='bg-linear-to-r from-blue-900 to-red-900 w-full min-h-screen flex flex-col justify-center items-center gap-6'>
       <h1 className='mt-4 text-2xl font-bold text-white'>Quiz Dev Community Mauá</h1>

       <section className='flex flex-col gap-12 mb-4'>
        <article className='flex flex-col gap-6'>
          <QrCodeCard></QrCodeCard>

          <button className='bg-black w-full py-2 text-xl font-semibold text-white rounded-full hover:cursor-pointer hover:scale-110 transition-transform duration-300'>Participar</button>
        </article>
        
        <Score 
        usersList={users}
        />
       </section>
    </main>
  )
}
