import logoUrl from '../assets/logo.png'

export default function Home() {
  return (
    <div>
        
        <div className="relative bg-[#041B2D] w-full h-screen overflow-hidden flex flex-col items-center justify-center gap-3">
            <h1 className="text-white text-6xl font-['Poppins']">Error 404!!</h1>
            <p className="text-center font-['Poppins'] text-white text-2x1">Ops! A página que você procura não foi encontrada.</p>
            <a className='text-black font-bold w-50 h-12 bg-[#FA6A1B] flex items-center justify-center rounded-lg' 
            href="/">Voltar para o Inicio</a>
            <img className='h-190 w-190 opacity-50 absolute top-60 right-220' src={logoUrl} alt="" />
        </div>  
    </div>
  );
}