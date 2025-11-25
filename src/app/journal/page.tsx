import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

const posts = [
  {
    id: 1,
    title: 'The Art of Luxury Packaging Design',
    excerpt: 'Exploring the principles that make packaging truly luxurious and memorable in competitive markets.',
    date: '2024-01-15',
    category: 'Design',
    readTime: '5 min read',
    image: '/api/placeholder/400/250'
  },
  {
    id: 2,
    title: 'Brand Strategy for Premium Spirits',
    excerpt: 'How to build a brand narrative that resonates with discerning consumers in the spirits industry.',
    date: '2024-01-08',
    category: 'Strategy',
    readTime: '4 min read',
    image: '/api/placeholder/400/250'
  },
  {
    id: 3,
    title: 'Sustainable Luxury: The Future of Design',
    excerpt: 'Balancing environmental responsibility with premium aesthetics in modern brand design.',
    date: '2024-01-02',
    category: 'Sustainability',
    readTime: '6 min read',
    image: '/api/placeholder/400/250'
  },
  {
    id: 4,
    title: 'Crafting Unforgettable Unboxing Experiences',
    excerpt: 'The psychology behind premium unboxing experiences and how to design for emotional impact.',
    date: '2023-12-20',
    category: 'Design',
    readTime: '3 min read',
    image: '/api/placeholder/400/250'
  },
  {
    id: 5,
    title: 'The Evolution of Luxury Brand Identity',
    excerpt: 'Tracing how luxury brand identities have transformed in the digital age while maintaining exclusivity.',
    date: '2023-12-12',
    category: 'Branding',
    readTime: '7 min read',
    image: '/api/placeholder/400/250'
  },
  {
    id: 6,
    title: 'Material Selection in Premium Packaging',
    excerpt: 'A guide to choosing materials that communicate quality and sustainability in packaging design.',
    date: '2023-12-05',
    category: 'Materials',
    readTime: '4 min read',
    image: '/api/placeholder/400/250'
  }
]

const categories = ['All', 'Design', 'Strategy', 'Sustainability', 'Branding', 'Materials']

export default function Journal() {
  return (
    <>
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-20 bg-beige-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-black mb-6">
              Journal
            </h1>
            <p className="text-xl text-black/60 leading-relaxed">
              Insights, thoughts, and perspectives on luxury design, branding, and the creative process.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 bg-beige-50 border-b border-beige-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-beige-100 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-block px-4 py-2 bg-gold-500 text-black text-sm font-medium rounded-full mb-4">
                  Featured
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-black mb-4">
                  {posts[0].title}
                </h2>
                <p className="text-black/60 mb-6 text-lg leading-relaxed">
                  {posts[0].excerpt}
                </p>
                <div className="flex items-center gap-6 text-black/60 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(posts[0].date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{posts[0].readTime}</span>
                  </div>
                </div>
              </div>
              <div className="bg-beige-200 aspect-[4/3] rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-20 bg-beige-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.slice(1).map((post) => (
              <article key={post.id} className="group cursor-pointer">
                <div className="bg-beige-200 aspect-[4/3] rounded-xl mb-6" />
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-gold-500 text-black text-xs font-medium rounded-full">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-4 text-black/40 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(post.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="font-serif text-xl font-medium text-black group-hover:text-gold-600 transition-colors leading-tight">
                    {post.title}
                  </h3>
                  
                  <p className="text-black/60 text-sm leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-black/40 text-sm">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                    <button className="group/link flex items-center gap-2 text-black hover:text-gold-600 transition-colors">
                      <span className="text-sm font-medium">Read More</span>
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </button>
                  </div>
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