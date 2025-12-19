'use client'

import Image from 'next/image'
import { Leaf, Sparkles, Calendar, Package, Heart, Award } from 'lucide-react'
import { useState } from 'react'

export default function Services() {
  const [activeService, setActiveService] = useState(0)

  const services = [
    {
      icon: Package,
      title: 'Custom Skincare Regimens',
      description: 'Personalized routines tailored to your unique skin type, concerns, and goals. Our science-backed formulations adapt to your skin\'s evolving needs.',
      features: [
        'Skin analysis & consultation',
        'Curated product selection',
        'Step-by-step guidance',
        'Progress tracking'
      ],
      image: '/images/services-subscription-product-1766167116663.png'
    },
    {
      icon: Calendar,
      title: 'Flexible Subscriptions',
      description: 'Never run out of your favorites. Enjoy convenient auto-delivery with complete flexibility to pause, skip, or modify your subscription anytime.',
      features: [
        'Save 15% on every order',
        'Free shipping always',
        'Adjust frequency easily',
        'Cancel anytime'
      ],
      image: '/images/services-subscription-feature-1766167115140.png'
    },
    {
      icon: Sparkles,
      title: 'Transformation Programs',
      description: 'Comprehensive 12-week skincare journeys designed to address specific concerns with targeted products, education, and community support.',
      features: [
        'Expert-designed protocols',
        'Weekly check-ins',
        'Educational content',
        'Community access'
      ],
      image: '/images/gallery-results-product-1766167115618.png'
    },
    {
      icon: Heart,
      title: 'Wellness Consultations',
      description: 'One-on-one virtual sessions with our certified skincare specialists who help you understand your skin and create lasting healthy habits.',
      features: [
        '30-minute video calls',
        'Personalized recommendations',
        'Follow-up support',
        'Product education'
      ],
      image: '/images/features-benefits-feature-1766167103923.png'
    }
  ]

  const commitments = [
    {
      icon: Leaf,
      title: 'Sustainable Packaging',
      description: 'Every product ships in 100% recyclable or compostable materials'
    },
    {
      icon: Award,
      title: 'Clean Formulations',
      description: 'Free from parabens, sulfates, and harmful chemicals'
    },
    {
      icon: Heart,
      title: 'Cruelty-Free',
      description: 'Never tested on animals, certified by leading organizations'
    }
  ]

  return (
    <section id="services" className="bg-white">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2 text-sm font-medium text-primary-600">
            <Sparkles className="h-4 w-4" />
            Our Services
          </div>
          <h2 className="text-4xl font-light tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Skincare that grows with you
          </h2>
          <p className="mt-6 text-lg font-light leading-relaxed text-gray-600">
            More than products—we offer personalized support, expert guidance, and sustainable solutions 
            that evolve with your skin's journey.
          </p>
        </div>

        {/* Service Cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-gray-50 transition-all duration-300 hover:shadow-lg"
                onMouseEnter={() => setActiveService(index)}
              >
                <div className="grid gap-8 p-10 lg:grid-cols-2 lg:gap-12">
                  {/* Content */}
                  <div className="flex flex-col justify-center">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-normal text-gray-900">
                      {service.title}
                    </h3>
                    <p className="mt-4 font-light leading-relaxed text-gray-600">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                          <div className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-secondary-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 lg:aspect-auto lg:h-full">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Commitments */}
        <div className="mt-32">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-3xl font-light tracking-tight text-gray-900 sm:text-4xl">
              Our commitment to you and the planet
            </h3>
            <p className="mt-4 text-lg font-light leading-relaxed text-gray-600">
              Beautiful skin shouldn't come at the earth's expense. Every choice we make is guided by 
              transparency, sustainability, and your wellbeing.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {commitments.map((commitment, index) => {
              const Icon = commitment.icon
              return (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-xl border border-gray-200 bg-white p-8 transition-all duration-300 hover:border-primary-200 hover:shadow-md"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary-100 text-secondary-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-normal text-gray-900">
                    {commitment.title}
                  </h4>
                  <p className="mt-2 text-sm font-light leading-relaxed text-gray-600">
                    {commitment.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-32 overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 to-primary-600">
          <div className="grid gap-12 p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
            <div className="flex flex-col justify-center">
              <h3 className="text-3xl font-light tracking-tight text-white sm:text-4xl">
                Not sure where to start?
              </h3>
              <p className="mt-4 text-lg font-light leading-relaxed text-primary-50">
                Take our 2-minute skin quiz to discover the perfect regimen for your unique needs. 
                Our experts will craft a personalized routine just for you.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <button className="rounded-full bg-white px-8 py-4 text-sm font-medium text-primary-600 shadow-sm transition-all hover:bg-gray-50 hover:shadow-md">
                  Take the Quiz
                </button>
                <button className="rounded-full border-2 border-white px-8 py-4 text-sm font-medium text-white transition-all hover:bg-white/10">
                  Book a Consultation
                </button>
              </div>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-white/10 lg:aspect-auto lg:h-full">
              <Image
                src="/images/hero-main-product-1766167104084.png"
                alt="Start your skincare journey"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 500px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}