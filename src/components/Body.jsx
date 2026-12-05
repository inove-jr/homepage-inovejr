import { Link } from "react-router-dom";
import data from "../data.json"

//aspect-square define que um elemento, imagem ou vídeo terá exatamente a mesma largura e altura (proporção 1:1)
//[word-spacing:6px] serve para ajustar o espaçamento entre as palavras;
//tracking-[value] serve para ajustar o espaçamento entre as letras;
//pointer-events-none ele define que um determinado elemento deixe de receber toques, hovers e cliques;
//mix-blend-lighten que controla como o elemento se mistura visualmente com o que está por trás dele.

export default function Body(){
    return(
        <div>   
            <div className="absolute bg-[#041B2D] w-full h-screen flex items-center justify-center overflow-hidden sm:w-full sm:h-screen"> 
                <img src="/lampada.png" alt="" className="h-screen w-full object-contain opacity-90 mix-blend-lighten pointer-events-none select-none"/>
            <div className="absolute bg-[#041B2D] w-full h-screen flex items-center justify-center overflow-hidden sm:w-full sm:h-screen"> 

                <img src="/lampada.png" alt="" className="w-full aspect-square object-contain opacity-90 mix-blend-lighten pointer-events-none select-none 
                sm:h-auto sm:w-auto sm:object-contain sm:absolute sm:opacity-90 sm:mix-blend-lighten sm:pointer-events-none sm:select-none"/>

                <div className="absolute w-[80%] h-auto flex flex-col justify-center items-center text-center text-white gap-10 sm:flex-row sm:justify-start sm:gap-10">
                    
                    <div className=" flex flex-col items-center justify-center h-auto w-70 gap-10 sm:h-auto sm:w-180 sm:gap-10 sm:items-start sm:text-left">

                        <h1 className="text-white pb-4 border-b-3 border-solid border-[#FA6A1B] text-[2.7rem] font-['Poppins'] leading-11 font-bold text-center sm:pb-3 sm:text-[2.8rem] sm:text-left sm:[word-spacing:6px] sm:tracking-[4px]">Inove o seu negócio</h1>
                        <p className="text-center sm:text-justify ">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Saepe eius sunt quasi sapiente sit. Sequi provident ab numquam iste praesentium maiores ea. Fugit provident delectus maxime voluptate voluptatem voluptates enim?</p>
                     
                        <div className="flex flex-col justify-center items-center gap-10 sm:flex-row sm:gap-105">
                                <a href="#" className="text-black font-bold w-50 h-12 bg-[#FA6A1B] flex items-center justify-center rounded-lg">CONTATE-NOS</a>
                         
                                <div className="flex gap-2 ">
                                    <a className="h-5 w-5 bg-blue-900 rounded-[50%] flex justify-center items-center">{data.redes_sociais[1].icone}</a>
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