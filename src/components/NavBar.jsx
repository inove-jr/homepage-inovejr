import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logoUrl from "../assets/logo.png";

export default function NavBar() {
  return (
    <div>
      <nav className=" bg-[#041B2D] w-full h-20 flex justify-center items-center text-white gap-17 sm:w-full sm:h-30 sm:gap-60">
        <div>
          <img src={logoUrl} alt="" className=" w-12 h-12 sm:w-20 sm:h-20 sm:cursor-pointer"/>
        </div>

        <ul className="flex gap-4 text-[0.6rem] sm:text-[0.9rem] sm:flex sm:gap-10">
            <li>
                <Button variant="ghost" asChild className="
                 rounded-none bg-transparent! text-white border-0 border-b-2 border-transparent hover:bg-transparent! hover:text-white hover:border-[#FA6A1B] py-3 ">
                  
                    <Link to="/QuemSomos">QUEM SOMOS</Link>
                    
                  </ Button>
            </li>
            <li>
                <Button variant="ghost" asChild  
                className="rounded-none bg-transparent! text-white border-0 border-b-2 border-transparent hover:bg-transparent! hover:text-white hover:border-[#FA6A1B] py-3 ">
                  <Link to="/Servicos"> SERVIÇOS </Link>
                </  Button>
            </li>
            <li>
                <Button variant="ghost" asChild className="rounded-none bg-transparent! text-white border-0 border-b-2 border-transparent hover:bg-transparent! hover:text-white hover:border-[#FA6A1B] py-3">
                  
                  <Link to="/Contato" >CONTATO</Link>
                </Button>
            </li>
        </ul>
      </nav>
    </div>
  );
}