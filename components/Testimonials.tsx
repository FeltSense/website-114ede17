'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'
import { useState } from 'react'

export default function Testimonials() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  const testimonials = [
    {
      image: '/images/testimonial-testimonials-main-0-1766167096766.jpg',
      quote: "My skin has never looked better. After just two weeks with Bloom & Wild's vitamin C serum, my dark spots have visibly faded and my complexion has this natural glow I've been searching for. Plus, knowing it's sustainably made makes me feel good about every application.",
      name: 'Sarah Mitchell',
      role: 'Verified Customer',
      rating: 5
    },
    {
      image: '/images/testimonial-testimonials-main-1-1766167097233.jpg',
      quote: "As someone with sensitive skin, I'm usually hesitant to try new products. Bloom & Wild's transparency about ingredients and their commitment to science-backed formulations gave me confidence. Three months in, and my rosacea has calmed significantly. This brand truly understands skin health.",
      name: 'Maya Patel',
      role: 'Verified Customer',
      rating: 5
    },
    {
      image: '/images/testimonial-testimonials-main-2-1766167097714.jpg',
      quote: "I love that I can achieve real results without compromising my values. The packaging is beautiful, the products work brilliantly, and I'm supporting a company that actually cares about environmental impact. It's rare to find all three in one brand.",
      name: 'Emma Chen',
      role: 'Verified Customer',
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Real transformations from real people who've discovered the power of sustainable skincare
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="bg-gray-50 rounded-2xl p-8 transition-all duration-300 hover:shadow-md"
              style={{
                transform: hoveredCard === index ? 'translateY(-4px)' : 'translateY(0)'
              }}
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent-500 text-accent-500"
                  />
                ))}
              </div>

              <blockquote className="text-gray-700 font-light leading-relaxed mb-8">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600 font-light">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 font-light mb-6">
            Join thousands who've transformed their skincare routine
          </p>
          <button className="bg-primary-500 text-white px-8 py-3 rounded-full font-medium hover:bg-primary-600 transition-colors duration-200">
            Start Your Journey
          </button>
        </div>
      </div>
    </section>
  )
}