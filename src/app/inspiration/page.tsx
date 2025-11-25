import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { Sparkles, Palette, Zap, Heart, Eye, Target } from 'lucide-react'

const inspirationItems = [
  {
    title: 'Japanese Minimalism',
    description: 'The art of less in luxury design',
    category: 'Aesthetics',
    icon: Sparkles
  },
  {
    title: 'Art Deco Revival',
    description: 'Modern interpretations of classic elegance',
    category: 'Movement',
    icon: Palette
  },
  {
    title: 'Natural Materials',
    description: 'Beauty in organic textures and forms',
    category: 'Materials',
    icon: Zap
  },
  {
    title: 'Timeless Typography',
    description: 'Enduring letterforms that speak volumes',
    category: 'Typography',
    icon: Eye
  },
  {
    title: 'Sensory Design',
    description: 'Engaging all senses in brand experiences',
    category: 'Experience',
    icon: Heart
  },
  {
    title: 'Cultural Heritage',
    description: 'Drawing inspiration from tradition and craft',
    category: 'Culture',
    icon: Target
  }
]

const philosophyPoints = [
  "Great design emerges from the intersection of beauty and purpose",
  "Every project begins with deep understanding and ends with timeless execution",
  "Our inspiration comes from the world around us—from nature to urban landscapes",
  "We balance traditional craftsmanship with cutting-edge innovation",
  "The result is work that feels inevitable—design that perfectly captures brand essence"
]

export default function Inspiration() {
  return (
    <>
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-black mb-6">
              Inspiration
            </h1>
            <p className="text-xl text-black/60 leading-relaxed">
              A visual journey through the elements, movements, and ideas that influence our creative process.
            </p>
          </div>
        </div>
      </section>

      {/* Inspiration Grid */}
      <section className="py-20 bg-beige-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {inspirationItems.map((item) => (
              <div
                key={item.title}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden bg-beige-200 aspect-[3/4] mb-6 rounded-2xl">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <div className="text-beige-100">
                      <span className="text-gold-400 text-sm font-medium">{item.category}</span>
                      <p className="text-sm mt-2 opacity-90 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="absolute top-6 right-6 w-12 h-12 bg-gold-500 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <item.icon className="w-6 h-6 text-black" />
                  </div>
                </div>
                
                <h3 className="font-serif text-xl font-medium text-black group-hover:text-gold-600 transition-colors">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-black text-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-6">
                Our Design Philosophy
              </h2>
              <p className="text-beige-300 text-lg">
                Principles that guide our creative process and ensure exceptional results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {philosophyPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-black text-sm font-bold">{index + 1}</span>
                  </div>
                  <p className="text-beige-300 leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Excellence',
                description: 'Pursuing the highest standards in every detail, from concept to execution.'
              },
              {
                title: 'Innovation',
                description: 'Embracing new ideas and technologies while respecting timeless principles.'
              },
              {
                title: 'Collaboration',
                description: 'Working closely with clients to transform vision into reality.'
              }
            ].map((value) => (
              <div key={value.title} className="text-center">
                <h3 className="font-serif text-2xl font-medium text-black mb-4">
                  {value.title}
                </h3>
                <p className="text-black/60 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}