// import { useState } from "react"

// interface QuizProps {
//     area: string,
// }

// interface AnswerProps {
//     option: string;
//     value: string;
//     chosen: boolean;
// }

// interface QuestionProps {
//     number: number,
//     text: string,
//     answered: boolean,
// }

// //juntar questions e answers? Pra vir uma pergunta e as opções de resposta junto.
// //quizPage deve receber: nome da area, lista de perguntas e as opções de resposta de cada pergunta (answerOptions). 

// export default function OldQuizPage({ area }: QuizProps) {

//     const [questions, setQuestions] = useState<QuestionProps[]>([
//         {number: 1, text: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", answered: false},
//         {number: 2, text: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb", answered: false},
//         {number: 3, text: "ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc", answered: false},
//         {number: 4, text: "ddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddd", answered: false},
//         {number: 5, text: "eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee", answered: false},
//         {number: 6, text: "fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff", answered: false},
//     ])

//     const [answerOptions, setAnswerOptions] = useState<AnswerProps[]>([
//         {option: "a)", value: "aaaaaaaaaaaaaaa aaaaaaaaaa aaaaaaaa aaaaaaaaaaaaaa", chosen: false},
//         {option: "b)", value: "aaaaaa aaaaaaaaaaaaaaaaaaa aaaaaaaaaaaa aaaaaaaaaa", chosen: false},
//         {option: "c)", value: "aaaaaaaaaaaaaaaa aaaaaaaaaa aaaaaaaaaaaaa aaaaaaaa", chosen: false},
//         {option: "d)", value: "aaaaaaaaa aaaaaaaaaaaaaaaa aaaaaaaaaa aaaaaaaaaaaa", chosen: false},
//     ])

//     const handleChooseAnswer = (selectedOption: string) => {
//         setAnswerOptions((prevOptions) => {
//             const selected = prevOptions.find(
//                 (answer) => answer.option === selectedOption
//             );
    
//             if (selected?.chosen) {
//                 return prevOptions.map((answer) => ({
//                     ...answer,
//                     chosen: false,
//                 }));
//             } else {
//                 return prevOptions.map((answer) => ({
//                     ...answer,
//                     chosen: answer.option === selectedOption,
//                 }));
//             }
//         });
//     };

//     //const userPoints = 0

//     //const countQuestion = 1

//     //const confirm = () => {}

//     return(
//         <main className='relative bg-linear-to-r from-blue-900 to-red-900 w-full min-h-screen flex flex-col justify-center items-center gap-6'>
//             <h1 className="text-white font-bold text-3xl mt-4">Quiz - {area}</h1>

//             {questions.map((question, index) => (
//                 <p className="bg-gray-900 w-80 p-4 text-white font-semibold rounded-lg wrap-break-word">
//                 {question.number}) {question.text}
//                 </p>
//             ))}

//             <section className="flex flex-col gap-2">
//                 {answerOptions.map((answer) => (
//                     <article
//                     onClick={() => handleChooseAnswer(answer.option)}
//                     className={`${answer.chosen ? `bg-gray-800 scale-105` : `bg-gray-900`} w-80 wrap-break-word rounded-lg text-white py-2 px-4 hover:cursor-pointer hover:scale-105 hover:bg-gray-800 transition-all duration-300`}>{answer.option} {answer.value}</article>
//                 ))}

//                 <button className="bg-gray-900 text-white font-semibold text-lg rounded-lg py-2 my-4 hover:scale-105 hover:cursor-pointer transition-all duration-300">Confirmar</button>
//             </section>
//         </main>
//     )
// }