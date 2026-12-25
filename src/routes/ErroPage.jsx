import logoUrl from '../assets/logo.png'

export default function Home() {
  return (
    <div>
        
        <div className="relative bg-[#041B2D] w-full h-screen overflow-hidden flex flex-col items-center justify-center gap-3">
            <h1 className="text-white z-10 text-3xl font-['Poppins'] sm:text-6xl">Error 404!!</h1>
            <p className="text-center z-10 font-['Poppins'] text-white text-2x1 ">Ops! A página que você procura não foi encontrada.</p>
            <a className='text-black z-10 font-bold w-50 h-12 bg-[#FA6A1B] flex items-center justify-center rounded-lg' 
            href="/">Voltar para o Inicio</a>
            <img className='h-100 w-100 z-0 opacity-50 absolute top-80 right-40 sm:h-190 sm:w-190 sm:opacity-50 sm:absolute sm:top-60 sm:right-220' src={logoUrl} alt="" />
        </div>  
    </div>
  );
}