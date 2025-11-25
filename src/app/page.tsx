import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { ArrowRight, Play, Sparkles, Target, Box, Palette, Eye, Star } from 'lucide-react'

const featuredWork = [
  {
    id: 1,
    title: 'The Macallan Estate',
    category: 'Spirits Packaging',
    description: 'Complete rebranding for premium single malt whisky',
    year: '2024',
    client: 'Premium Distillers',
    awards: ['World Design Awards 2024']
  },
  {
    id: 2,
    title: 'Johnnie Walker Blue Label',
    category: 'Brand Identity',
    description: 'Strategic repositioning and visual identity refresh',
    year: '2024',
    client: 'Diageo',
    awards: ['Red Dot Award 2024']
  },
  {
    id: 3,
    title: 'Guinness Limited Edition',
    category: 'Packaging Design',
    description: 'Special edition packaging for iconic stout brand',
    year: '2023',
    client: 'Diageo',
    awards: ['Pentawards 2023']
  }
]

const services = [
  {
    title: 'Brand Strategy',
    description: 'Strategic positioning and narrative development for lasting brand impact',
    icon: Target,
    features: ['Brand Audits', 'Market Research', 'Positioning']
  },
  {
    title: 'Packaging Design',
    description: 'Iconic packaging that captivates and communicates luxury',
    icon: Box,
    features: ['Structural Design', 'Visual Identity', 'Materials']
  },
  {
    title: 'Product Design',
    description: 'Thoughtful product design that enhances user experience',
    icon: Palette,
    features: ['Industrial Design', 'Prototyping', 'Manufacturing']
  },
  {
    title: 'Creative Direction',
    description: 'End-to-end creative leadership across all brand touchpoints',
    icon: Eye,
    features: ['Art Direction', 'Campaigns', 'Brand Guardianship']
  }
]

const stats = [
  { number: '50+', label: 'Projects Completed' },
  { number: '15+', label: 'Industry Awards' },
  { number: '100%', label: 'Client Satisfaction' },
  { number: '8', label: 'Years Experience' }
]

const testimonials = [
  {
    quote: "Skye's design transformed our brand perception and drove a 40% increase in premium sales.",
    author: "Sarah Chen",
    role: "Marketing Director, The Macallan",
    company: "Edrington Group"
  },
  {
    quote: "Working with Skye was transformative. Their strategic approach to packaging design elevated our entire product line.",
    author: "Marcus Rodriguez",
    role: "Global Brand Manager",
    company: "Diageo"
  }
]

export default function Home() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative bg-beige-100 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-beige-200/30 via-beige-100/10 to-gold-50/20" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-100/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-beige-300/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          {/* Pre-title */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-2 h-2 bg-gold-500 rounded-full"></div>
            <span className="text-sm font-medium text-black/60 tracking-widest uppercase">
              Luxury Design Studio
            </span>
            <div className="w-2 h-2 bg-gold-500 rounded-full"></div>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light mb-6 text-black tracking-tight leading-none">
            Skye
            <br />
            <span className="text-gold-600">Hundermark</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-black/70 mb-8 max-w-3xl mx-auto font-light leading-relaxed">
            Creating <span className="text-gold-600 font-medium">iconic</span>,{' '}
            <span className="text-gold-600 font-medium">intelligent</span>, and{' '}
            <span className="text-gold-600 font-medium">irresistible</span> design 
            for luxury brands worldwide
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="group bg-black text-beige-100 px-8 py-4 hover:bg-gold-600 transition-all duration-300 flex items-center gap-3 rounded-lg">
              <span className="font-medium">View Our Work</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group border-2 border-black text-black px-8 py-4 hover:bg-black hover:text-beige-100 transition-all duration-300 flex items-center gap-3 rounded-lg">
              <span className="font-medium">Our Process</span>
              <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-serif text-2xl font-medium text-gold-600 mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-black/60 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-black/40 font-medium tracking-widest">SCROLL</span>
            <div className="w-6 h-10 border-2 border-black/20 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-black/40 rounded-full mt-2 animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-20 bg-beige-50" id="work">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-gold-500"></div>
                <span className="text-sm font-medium text-gold-600 tracking-widest uppercase">
                  Selected Projects
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-black mb-4">
                Featured Work
              </h2>
              <p className="text-black/60 text-lg max-w-2xl leading-relaxed">
                Discover how we transform visionary brands into iconic market leaders through strategic design and exceptional craftsmanship.
              </p>
            </div>
            <button className="group flex items-center gap-2 text-black hover:text-gold-600 transition-colors font-medium">
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredWork.map((project, index) => (
              <article
                key={project.id}
                className="group cursor-pointer bg-beige-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500"
              >
                <div className="relative overflow-hidden bg-beige-200 aspect-[4/3]">
                  {/* Project Image Placeholder */}
                  <div className="absolute inset-0 bg-gradient-to-br from-beige-300 to-beige-400"></div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-between p-6">
                    <div className="flex justify-between items-start">
                      <span className="text-beige-100 text-sm font-medium bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                        {project.client}
                      </span>
                      <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 text-black ml-0.5" />
                      </div>
                    </div>
                    <div className="text-beige-100">
                      <p className="text-gold-400 text-sm font-medium mb-2">{project.category}</p>
                      <p className="text-sm opacity-90 leading-relaxed">{project.description}</p>
                    </div>
                  </div>

                  {/* Awards Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-1 bg-black/90 backdrop-blur-sm text-beige-100 px-3 py-1 rounded-full">
                    <Star className="w-3 h-3 text-gold-400" />
                    <span className="text-xs font-medium">Award Winner</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-serif text-xl font-medium text-black mb-2 group-hover:text-gold-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gold-600 text-sm font-medium">{project.category}</p>
                    </div>
                    <span className="text-black/40 text-sm font-medium">{project.year}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {project.awards.map((award, awardIndex) => (
                      <span
                        key={awardIndex}
                        className="px-2 py-1 bg-gold-100 text-gold-700 text-xs rounded-full"
                      >
                        {award}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-black text-beige-100" id="services">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-6 h-px bg-gold-500"></div>
              <span className="text-sm font-medium text-gold-400 tracking-widest uppercase">
                What We Do
              </span>
              <div className="w-6 h-px bg-gold-500"></div>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-6">
              Our Services
            </h2>
            <p className="text-beige-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Comprehensive design solutions crafted for luxury brands seeking to establish 
              iconic presence and drive meaningful market impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="group p-6 border border-beige-800 hover:border-gold-500 bg-black/50 hover:bg-black/70 transition-all duration-300 rounded-2xl backdrop-blur-sm"
              >
                <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-black" />
                </div>
                <h3 className="font-serif text-xl font-medium mb-4 text-gold-400">
                  {service.title}
                </h3>
                <p className="text-beige-300 leading-relaxed mb-4 text-sm">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-beige-400 text-sm">
                      <div className="w-1.5 h-1.5 bg-gold-500 rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-6 h-px bg-gold-500"></div>
              <span className="text-sm font-medium text-gold-600 tracking-widest uppercase">
                Client Stories
              </span>
              <div className="w-6 h-px bg-gold-500"></div>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-black mb-6">
              Trusted by Luxury Brands
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-beige-50 border border-beige-300 rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <blockquote className="text-black/70 text-lg leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <div className="font-medium text-black">{testimonial.author}</div>
                  <div className="text-sm text-black/60">{testimonial.role}</div>
                  <div className="text-sm text-gold-600 font-medium">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-black to-gold-900 text-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-6 h-px bg-gold-400"></div>
              <span className="text-sm font-medium text-gold-300 tracking-widest uppercase">
                Let's Create Together
              </span>
              <div className="w-6 h-px bg-gold-400"></div>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-6">
              Ready to Elevate Your Brand?
            </h2>
            <p className="text-beige-300 mb-8 text-lg leading-relaxed">
              Let's discuss how we can transform your vision into an iconic brand presence that captivates your audience and dominates your market.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="group bg-gold-500 text-black px-8 py-4 hover:bg-gold-400 transition-all duration-300 flex items-center gap-3 rounded-lg font-medium">
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group border-2 border-beige-100 text-beige-100 px-8 py-4 hover:bg-beige-100 hover:text-black transition-all duration-300 flex items-center gap-3 rounded-lg font-medium">
                <span>View Our Process</span>
                <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}