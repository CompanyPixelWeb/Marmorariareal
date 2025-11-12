"use client"

import { ChefHat, Droplets, Hammer, Stars as Stairs, Flame, Sparkles } from "lucide-react"

const products = [
  {
    icon: ChefHat,
    title: "Bancadas de Cozinha",
    description: "Bancadas personalizadas em mármore, granito e quartzo com acabamento impecável.",
  },
  {
    icon: Droplets,
    title: "Pias e Lavatórios",
    description: "Peças únicas que combinam funcionalidade e elegância para seu banheiro.",
  },
  {
    icon: Hammer,
    title: "Revestimentos e Painéis",
    description: "Acabamentos sofisticados que transformam ambientes com beleza natural.",
  },
  {
    icon: Stairs,
    title: "Escadas e Soleiras",
    description: "Estruturas robustas e refinadas que agregam valor ao seu espaço.",
  },
  {
    icon: Flame,
    title: "Churrasqueiras e Áreas Gourmet",
    description: "Ambientes especiais criados com pedra natural de alta durabilidade.",
  },
  {
    icon: Sparkles,
    title: "Acabamentos e Instalações",
    description: "Serviço completo de polimento, selagem e instalação profissional.",
  },
]

export default function Products() {
  return (
    <section id="products" className="py-20 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">Nossos Produtos e Serviços</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Soluções completas em pedra natural para todos os seus ambientes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon
            return (
              <div
                key={index}
                className="bg-white rounded-lg p-8 shadow-sm hover:shadow-lg transition-all transform hover:scale-105 border border-border"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{product.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
