import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Juliana R.",
    text: "Excelente acabamento e atendimento rápido! A equipe foi muito profissional e o resultado superou nossas expectativas.",
    rating: 5,
  },
  {
    name: "Carlos M.",
    text: "Obra de arte em forma de bancada! Recomendo a Marmoraria Real para qualquer projeto. Qualidade incomparável.",
    rating: 5,
  },
  {
    name: "Fernanda P.",
    text: "Atendimento personalizado desde o início. Percebemos que se importavam com cada detalhe do nosso banheiro.",
    rating: 5,
  },
  {
    name: "Roberto S.",
    text: "Investimento que vale cada centavo. A beleza e durabilidade da pedra escolhida transformaram totalmente nossa cozinha.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">Depoimentos de Clientes</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Veja o que nossos clientes dizem sobre nos trabalhos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 shadow-sm border border-border hover:shadow-md transition-all"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>
              <p className="font-semibold text-foreground">— {testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
