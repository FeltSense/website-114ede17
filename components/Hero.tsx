'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Leaf } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-main-hero-1766167107265.png"
          alt="Natural skincare ingredients and botanical elements"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/70 via-neutral-900/60 to-neutral-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 sm:py-40">
        <div className="max-w-4xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Leaf className="w-4 h-4 text-secondary-400" />
            <span className="text-sm font-light text-white">Science Meets Sustainability</span>
          </div>

          {/* Headline */}
          <h1
            className={`text-5xl sm:text-6xl lg:text-7xl font-light text-white mb-8 leading-tight transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Sustainable, science-backed{' '}
            <span className="font-semibold text-primary-400">skincare</span> that delivers{' '}
            <span className="font-semibold">visible results</span> while protecting our planet
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg sm:text-xl text-neutral-200 font-light mb-12 max-w-2xl leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Experience transformative skincare formulated with clean, clinically-proven ingredients. 
            Every product is crafted with intention, backed by research, and designed to nurture both 
            your skin and the earth.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <Link
              href="#pricing"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/30"
            >
              Start Your Glow Journey
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            
            <Link
              href="#features"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium rounded-lg border border-white/20 transition-all duration-300 hover:border-white/40"
            >
              Learn More
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className={`flex flex-wrap items-center gap-8 mt-16 pt-8 border-t border-white/10 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="flex flex-col">
              <span className="text-3xl font-semibold text-white mb-1">100%</span>
              <span className="text-sm font-light text-neutral-300">Clean Ingredients</span>
            </div>
            <div className="h-12 w-px bg-white/20" />
            <div className="flex flex-col">
              <span className="text-3xl font-semibold text-white mb-1">Zero</span>
              <span className="text-sm font-light text-neutral-300">Carbon Footprint</span>
            </div>
            <div className="h-12 w-px bg-white/20" />
            <div className="flex flex-col">
              <span className="text-3xl font-semibold text-white mb-1">50K+</span>
              <span className="text-sm font-light text-neutral-300">Happy Customers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs font-light text-white/60 uppercase tracking-wider">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
        </div>
      </div>
    </section>
  )
}