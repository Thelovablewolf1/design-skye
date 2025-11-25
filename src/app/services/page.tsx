import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { Check, ArrowRight, Palette, Box, Target, Eye } from 'lucide-react'

const services = [
  {
    title: 'Brand Strategy',
    description: 'Comprehensive brand positioning and narrative development that sets the foundation for iconic brands.',
    features: ['Brand Audits', 'Market Research', 'Positioning Strategy', 'Brand Architecture', 'Voice & Tone'],
    icon: Target
  },
  {
    title: 'Packaging Design',
    description: 'Captivating packaging solutions that tell your brand story and create unforgettable unboxing experiences.',
    features: ['Structural Design', 'Visual Identity', 'Material Selection', 'Print Production', '3D Prototyping'],
    icon: Box
  },
  {
    title: 'Product Design',
    description: 'Thoughtful product design that seamlessly blends form and function while enhancing user experience.',
    features: ['Industrial Design', 'User Research', 'Prototyping', 'Manufacturing Support', 'Quality Control'],
    icon: Palette
  },
  {
    title: 'Creative Direction',
    description: 'End-to-end creative leadership ensuring cohesive brand expression across all touchpoints.',
    features: ['Art Direction', 'Campaign Development', 'Content Strategy', 'Team Leadership', 'Brand Guardianship'],
    icon: Eye
  }
]

export default function Services() {
  return (
    <>
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-black mb-6">
              Our Services
            </h1>
            <p className="text-xl text-black/60 leading-relaxed">
              Comprehensive design solutions tailored for luxury brands seeking to make a lasting impact in their market.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-beige-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="bg-beige-100 p-8 border border-beige-300 hover:border-gold-500 transition-all duration-300 group rounded-2xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gold-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <service.icon className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-black">
                    {service.title}
                  </h3>
                </div>
                
                <p className="text-black/60 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-black/70">
                      <Check className="w-5 h-5 text-gold-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-black text-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-6">
              Our Process
            </h2>
            <p className="text-beige-300 text-lg max-w-2xl mx-auto">
              A collaborative approach that ensures your vision is brought to life with precision and creativity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Deep dive into your brand and objectives' },
              { step: '02', title: 'Strategy', description: 'Develop comprehensive brand positioning' },
              { step: '03', title: 'Design', description: 'Create visual identity and brand assets' },
              { step: '04', title: 'Delivery', description: 'Implement and launch across all touchpoints' }
            ].map((phase) => (
              <div key={phase.step} className="text-center">
                <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-black font-bold text-lg">{phase.step}</span>
                </div>
                <h3 className="font-serif text-xl font-medium text-gold-400 mb-2">
                  {phase.title}
                </h3>
                <p className="text-beige-300 text-sm">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-black mb-6">
              Ready to Begin Your Project?
            </h2>
            <p className="text-black/60 mb-8 text-lg">
              Let's discuss how we can transform your brand into an iconic presence in your market.
            </p>
            <button className="group bg-black text-beige-100 px-8 py-4 hover:bg-gold-600 transition-all duration-300 flex items-center gap-3 mx-auto">
              <span className="font-medium">Start a Conversation</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}