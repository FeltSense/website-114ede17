'use client'

import { Beaker, Package, Shield, TrendingUp, Leaf, Gift } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: Beaker,
      title: 'Clinically Proven Formulas',
      description: 'Natural, sustainable ingredients backed by rigorous scientific testing to ensure both efficacy and environmental responsibility.',
    },
    {
      icon: Package,
      title: '100% Sustainable Packaging',
      description: 'Every bottle, tube, and box is fully recyclable and biodegradable—because beautiful skin shouldn\'t cost the earth.',
    },
    {
      icon: Shield,
      title: 'Dermatologist-Tested',
      description: 'Rigorously tested and approved by skin experts. Cruelty-free always, so you can feel good about every application.',
    },
    {
      icon: TrendingUp,
      title: 'Visible Results Fast',
      description: 'See real transformation in as little as 2 weeks. Science-backed formulas that work as hard as you do.',
    },
    {
      icon: Leaf,
      title: 'Carbon-Neutral Impact',
      description: 'From production to your doorstep, we offset 100% of our carbon footprint. Skincare that loves your skin and the planet.',
    },
    {
      icon: Gift,
      title: 'Flexible Subscriptions',
      description: 'Enjoy exclusive savings and never run out of your favorites. Pause, skip, or cancel anytime—no strings attached.',
    },
  ]

  return (
    <section id="features" className="relative py-32 bg-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-secondary-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-900 mb-6">
            Why Choose <span className="font-normal text-primary-500">Bloom & Wild</span>
          </h2>
          <p className="text-lg text-gray-600 font-light leading-relaxed">
            We believe that radiant skin and a thriving planet go hand in hand. Every product is thoughtfully crafted with your wellbeing and our world in mind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl p-8 border border-gray-100 transition-all duration-500 hover:shadow-lg hover:-translate-y-1 hover:border-primary-200"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-500/0 rounded-2xl transition-all duration-500 group-hover:from-primary-500/5 group-hover:to-transparent"></div>
                
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary-500/20">
                    <Icon className="w-7 h-7 text-white" strokeWidth={1.5} />
                  </div>

                  <h3 className="text-xl font-normal text-gray-900 mb-3 transition-colors duration-300 group-hover:text-primary-500">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-20 relative rounded-3xl overflow-hidden">
          <div className="relative h-80 sm:h-96">
            <Image
              src="/images/features-benefits-feature-1766167103923.png"
              alt="Bloom & Wild sustainable skincare ingredients"
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-900/40 to-transparent"></div>
          </div>
          
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-2xl px-8 sm:px-12 lg:px-16">
              <p className="text-3xl sm:text-4xl font-light text-white mb-4 leading-tight">
                Join thousands who've discovered the power of <span className="font-normal text-primary-300">sustainable beauty</span>
              </p>
              <p className="text-lg text-gray-200 font-light">
                Experience the transformation while making a positive impact on our planet.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
