'use client'

import { useState } from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

const projects = [
  {
    id: 1,
    title: 'The Macallan Estate',
    category: 'Spirits Packaging',
    description: 'Complete rebranding and packaging design for premium single malt whisky',
    year: '2024',
    tags: ['Branding', 'Packaging', 'Luxury']
  },
  {
    id: 2,
    title: 'Johnnie Walker Blue Label',
    category: 'Brand Identity',
    description: 'Strategic repositioning and visual identity refresh',
    year: '2024',
    tags: ['Brand Strategy', 'Visual Identity']
  },
  {
    id: 3,
    title: 'Guinness Limited Edition',
    category: 'Packaging Design',
    description: 'Special edition packaging for iconic stout brand',
    year: '2023',
    tags: ['Packaging', 'Limited Edition']
  },
  {
    id: 4,
    title: 'Coca-Cola Signature',
    category: 'Product Design',
    description: 'Premium product line extension and bottle design',
    year: '2023',
    tags: ['Product Design', 'Beverage']
  },
  {
    id: 5,
    title: 'Perrier Luxury Line',
    category: 'Brand Strategy',
    description: 'Market positioning and packaging for premium mineral water',
    year: '2023',
    tags: ['Strategy', 'Packaging']
  },
  {
    id: 6,
    title: 'Fever-Tree Artisan',
    category: 'Packaging Design',
    description: 'Limited edition mixer packaging collection',
    year: '2022',
    tags: ['Packaging', 'Collection']
  }
]

const categories = ['All', 'Spirits Packaging', 'Brand Identity', 'Packaging Design', 'Product Design', 'Brand Strategy']

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeCategory)

  return (
    <>
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-black mb-6">
              Portfolio
            </h1>
            <p className="text-xl text-black/60 leading-relaxed">
              A curated selection of our work with premium brands, showcasing our approach to iconic design.
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-beige-50 border-b border-beige-300 sticky top-0 z-40 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 text-sm font-medium transition-all duration-300 rounded-full ${
                  activeCategory === category
                    ? 'bg-black text-beige-100'
                    : 'bg-beige-200 text-black hover:bg-beige-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-beige-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden bg-beige-200 aspect-[4/3] mb-6 rounded-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div className="text-beige-100">
                      <p className="text-gold-400 text-sm font-medium mb-2">{project.category}</p>
                      <p className="text-sm opacity-90 leading-relaxed">{project.description}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-black mb-2 group-hover:text-gold-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gold-600 text-sm font-medium">{project.category}</p>
                  </div>
                  <span className="text-black/40 text-sm">{project.year}</span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-beige-200 text-black/60 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}