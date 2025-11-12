"use client"

import { useState } from "react"

const portfolioItems = [
  {
    id: 1,
    title: "Bancada Premium - Cozinha Moderna",
    image: "/marble-kitchen-countertop-modern-design.jpg",
  },
  {
    id: 2,
    title: "Lavatório Luxo - Banheiro Social",
    image: "/marble-bathroom-sink-luxury.jpg",
  },
  {
    id: 3,
    title: "Escada Elegante - Hall de Entrada",
    image: "/marble-staircase-elegant-entrance.jpg",
  },
  {
    id: 4,
    title: "Painel Revestimento - Sala Estar",
    image: "/marble-wall-panel-living-room.jpg",
  },
  {
    id: 5,
    title: "Churrasqueira Gourmet - Área Externa",
    image: "/stone-barbecue-gourmet-area.jpg",
  },
  {
    id: 6,
    title: "Combinação - Cozinha e Banheiro",
    image: "/marble-kitchen-bathroom-combination-design.jpg",
  },
  {
    id: 7,
    title: "Mesa de Jantar - Granito Especial",
    image: "/granite-dining-table-special.jpg",
  },
  {
    id: 8,
    title: "Piso Revestido - Sala de Estar",
    image: "/marble-floor-living-space.jpg",
  },
  {
    id: 9,
    title: "Acabamento Premium - Detalhe",
    image: "/marble-stone-finishing-detail.jpg",
  },
]

export default function Portfolio() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="portfolio" className="py-20 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">Galeria de Projetos</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Confira alguns de nossos trabalhos realizados com excelência
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <h3 className="text-white font-semibold text-lg">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
