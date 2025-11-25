import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black text-beige-100 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-sm">SH</span>
              </div>
              <span className="font-serif text-2xl font-semibold">Skye Hundermark</span>
            </div>
            <p className="text-beige-300 max-w-md mb-6 leading-relaxed">
              Creating iconic, intelligent, and irresistible design for luxury brands worldwide. 
              Transforming vision into timeless brand experiences.
            </p>
            <div className="flex items-center gap-4 text-beige-300">
              <a 
                href="mailto:skyehundermark16@gmail.com"
                className="flex items-center gap-2 hover:text-gold-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>skyehundermark16@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-gold-400">Explore</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/services" className="text-beige-300 hover:text-gold-400 transition-colors">Services</Link>
              <Link href="/portfolio" className="text-beige-300 hover:text-gold-400 transition-colors">Portfolio</Link>
              <Link href="/inspiration" className="text-beige-300 hover:text-gold-400 transition-colors">Inspiration</Link>
              <Link href="/journal" className="text-beige-300 hover:text-gold-400 transition-colors">Journal</Link>
              <Link href="/contact" className="text-beige-300 hover:text-gold-400 transition-colors">Contact</Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-gold-400">Services</h3>
            <nav className="flex flex-col gap-2 text-beige-300">
              <span>Brand Strategy</span>
              <span>Packaging Design</span>
              <span>Product Design</span>
              <span>Creative Direction</span>
              <span>Brand Identity</span>
            </nav>
          </div>
        </div>

        <div className="border-t border-beige-800 mt-12 pt-8 text-center text-beige-400">
          <p>&copy; 2024 Skye Hundermark Design. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}