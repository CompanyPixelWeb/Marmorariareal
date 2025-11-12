export default function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="rounded-lg overflow-hidden shadow-lg">
            <img
              src="/marble-cutting-polishing-process-craftsmen.jpg"
              alt="Processo de corte e polimento de pedra"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
              Tradição e Qualidade em Marmoraria
            </h2>

            <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
              Com mais de 20 anos de experiência, a Marmoraria Real se estabeleceu como referência em excelência e
              sofisticação. Trabalhamos exclusivamente com materiais de alta durabilidade e durabilidade comprovada.
            </p>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Cada projeto é executado com acabamento impecável, respeito aos prazos e atendimento personalizado. Nossa
              equipe de especialistas garante que sua visão se torne realidade com a maior qualidade.
            </p>

            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Materiais Premium</h3>
                  <p className="text-sm text-muted-foreground">
                    Selecionamos apenas as melhores pedras naturais do mercado
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Acabamento Impecável</h3>
                  <p className="text-sm text-muted-foreground">Processos de polimento e selagem de alta qualidade</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-primary font-bold">✓</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Atendimento Personalizado</h3>
                  <p className="text-sm text-muted-foreground">Dedicação total ao seu projeto e satisfação garantida</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
