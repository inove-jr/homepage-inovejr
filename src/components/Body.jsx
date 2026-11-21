import { Link } from "react-router-dom";
import data from "../data.json"

//aspect-square define que um elemento, imagem ou vídeo terá exatamente a mesma largura e altura (proporção 1:1)

export default function Body(){
    return(
        <div>   
            <div className="absolute bg-[#092435] w-full h-screen flex items-center justify-center overflow-hidden sm:w-full sm:h-screen"> 
                <img src="/lampada.png" alt="" className="h-screen w-full object-contain opacity-90 mix-blend-lighten pointer-events-none select-none"/>
            <div className="absolute bg-[#092435] w-full h-screen flex items-center justify-center overflow-hidden sm:w-full sm:h-screen"> 
                <img src="/lampada.png" alt="" className="w-full aspect-square object-contain opacity-90 mix-blend-lighten pointer-events-none select-none 
                sm:h-auto sm:w-auto sm:object-contain sm:absolute sm:opacity-90 sm:mix-blend-lighten sm:pointer-events-none sm:select-none"/>
                <div className="absolute w-[80%] h-auto flex flex-col justify-center items-center text-center text-white gap-10 sm:flex sm:flex-row sm:justify-center sm:items-center sm:gap-100 ">
                    <div className=" flex flex-col items-center justify-center h-auto w-70 gap-10 sm:h-auto sm:w-70 sm:gap-10">
                        <h1 className="text-white text-[2.7rem] border-b-3 font-['Poppins'] font-bold border-amber-500 border-solid text-center sm:text-[2rem]">Inove o seu negócio</h1>
                        <p className="text-justify">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe eius sunt quasi sapiente sit. Sequi provident ab numquam iste praesentium maiores ea. Fugit provident delectus maxime voluptate voluptatem voluptates enim?</p>
                     
                        <div className="flex flex-col justify-center items-center gap-10 sm:flex-row">
                                <a href="#" className="text-black font-bold w-50 h-12 bg-amber-500 flex items-center justify-center rounded-lg">Contate-nos</a>
                                <div className="flex gap-2 ">
                                    <a className="h-5 w-5 bg-blue-900 rounded-[50%] flex justify-center items-center">A</a>
                                    <a className="h-5 w-5 bg-blue-900 rounded-[50%] flex justify-center items-center">A</a>
                                    <a className="h-5 w-5 bg-blue-900 rounded-[50%] flex justify-center items-center">A</a>
                                    <a className="h-5 w-5 bg-blue-900 rounded-[50%] flex justify-center items-center">A</a>  
                                </div> 
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    );
}