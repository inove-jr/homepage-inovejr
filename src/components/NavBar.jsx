import { Link } from "react-router-dom";
import logoUrl from '../assets/logo.png'


export default function NavBar() {
  return (
    <div>
      <nav className=" bg-[#041B2D] w-full h-20 flex justify-center items-center text-white gap-17 sm:w-full sm:h-30 sm:gap-60">
        <div>
          <img src={logoUrl} alt="" className=" w-12 h-12 sm:w-20 sm:h-20 sm:cursor-pointer"/>
        </div>

        <ul className="flex gap-4 text-[0.6rem] sm:text-[0.9rem] sm:flex sm:gap-10">
            <li>
                <Link to="/QuemSomos" className="
                  hover:border-b-3 
                  border-solid 
                  border-[#FA6A1B] 
                  py-3 

                  sm:hover:border-b-3 
                  sm:border-solid 
                  sm:border-[#FA6A1B]
                  sm:py-3">
                    QUEM SOMOS
                </Link>
            </li>
            <li>
                <Link to="/Servicos" className="
                hover:border-b-3 
                border-solid 
                border-[#FA6A1B]
                py-3 

                sm:hover:border-b-3 
                sm:border-solid 
                sm:border-[#FA6A1B]
                sm:py-3">
                  SERVIÇOS
                </Link>
            </li>
            <li>
                <Link to="/Contato" className="
                hover:border-b-3 
                border-solid 
                border-[#FA6A1B]
                py-3 
                
                sm:hover:border-b-3 
                sm:border-solid 
                sm:border-[#FA6A1B] 
                sm:py-3">CONTATO</Link>
            </li>
        </ul>
      </nav>
    </div>
  );
}