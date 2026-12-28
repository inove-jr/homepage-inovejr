const LOCATION = "UNIVASF Campus Juazeiro"
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(LOCATION)}&z=16&hl=pt-BR&output=embed`

export default function ContactSection() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-titulo"
      className="grid grid-cols-1 border-y-8 border-inove-soft bg-white md:grid-cols-2"
    >
      <div className="flex flex-col items-center justify-center px-5 py-8 md:py-14">
        <div className="w-full max-w-md">
          <h2
            id="contato-titulo"
            className="mb-6 flex items-center gap-2 text-3xl font-bold tracking-wide text-contact-navy uppercase sm:text-4xl"
          >
            <span aria-hidden="true" className="h-[1em] w-2 rounded-full bg-inove-soft" />
            Contate-nos
          </h2>

          {/* O formulário de mensagens será inserido aqui. */}

          <div id="contato-formulario" className="min-h-80 w-full" />
        </div>
      </div>

      <div className="flex bg-contact-navy md:order-first md:justify-end md:py-14 md:pl-[14%]">
        <iframe
          src={MAP_SRC}
          title="Localização da Empresa Júnior no Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="block h-64 w-full border-0 md:h-full md:min-h-96 md:rounded-xl md:rounded-r-none"
        />
      </div>
    </section>
  )
}
