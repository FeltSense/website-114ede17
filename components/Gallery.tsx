'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function Gallery() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const galleryItems = [
    {
      src: "/images/hero-main-product-1766167104084.png",
      alt: "Premium skincare product in natural setting"
    },
    {
      src: "/images/features-benefits-feature-1766167103923.png",
      alt: "Science-backed skincare formula ingredients"
    },
    {
      src: "/images/gallery-results-product-1766167115618.png",
      alt: "Visible skincare transformation results"
    },
    {
      src: "/images/services-subscription-product-1766167116663.png",
      alt: "Sustainable skincare subscription collection"
    },
    {
      src: "/images/services-subscription-feature-1766167115140.png",
      alt: "Eco-friendly packaging and delivery"
    },
    {
      src: "/images/cta-guarantee-background-1766167124501.png",
      alt: "Natural ingredients for healthy skin"
    },
    {
      src: "/images/cta-guarantee-feature-1766167124049.png",
      alt: "Quality assurance and testing process"
    },
    {
      src: "/images/contact-main-background-1766167124895.png",
      alt: "Bloom & Wild skincare community"
    }
  ]

  return (
    <section id="gallery" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mb-20">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Our Work
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            Discover how science meets nature in our sustainable skincare journey. 
            From ingredient sourcing to transformative results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`relative overflow-hidden bg-gray-100 transition-all duration-500 ${
                index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : 'aspect-square'
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className={`relative w-full h-full transition-transform duration-700 ease-out ${
                hoveredIndex === index ? 'scale-110' : 'scale-100'
              }`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              
              <div className={`absolute inset-0 bg-gradient-to-t from-primary-500/90 via-primary-500/40 to-transparent transition-opacity duration-500 ${
                hoveredIndex === index ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white text-sm font-light leading-relaxed">
                    {item.alt}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-600 font-light mb-8">
            Join thousands experiencing visible transformations with sustainable skincare
          </p>
          <button className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 text-white font-normal hover:bg-primary-600 transition-colors duration-300">
            Explore Our Collection
          </button>
        </div>
      </div>
    </section>
  )
}