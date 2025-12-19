'use client'

import { Check, Sparkles } from 'lucide-react'
import { useState } from 'react'

export default function Pricing() {
  const [isHovered, setIsHovered] = useState(false)

  const benefits = [
    'Exclusive Founding Member status',
    'Priority access to new product launches',
    'Personalized skincare routine guide',
    'Free shipping on your first order',
    'Lifetime 15% discount on all products'
  ]

  return (
    <section id="pricing" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium text-primary-600">Early Access</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-light text-neutral-900 mb-6">
            Reserve Your Spot
          </h2>
          <p className="text-lg text-neutral-600 font-light">
            Join our founding community and be among the first to experience science-backed, sustainable skincare that transforms your routine.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div 
            className="relative bg-gradient-to-br from-neutral-50 to-white border border-neutral-200 rounded-3xl p-10 shadow-sm hover:shadow-md transition-all duration-300"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full shadow-md">
              <span className="text-sm font-semibold text-white tracking-wide">Limited Founding Member</span>
            </div>

            <div className="pt-6 pb-8 border-b border-neutral-200">
              <div className="flex items-baseline justify-center gap-2 mb-2">
                <span className="text-6xl font-light text-neutral-900">$29</span>
              </div>
              <p className="text-center text-neutral-600 font-light">One-time pre-order</p>
            </div>

            <div className="py-8 space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-secondary-600" />
                  </div>
                  <span className="text-neutral-700 font-light">{benefit}</span>
                </div>
              ))}
            </div>

            <a
              href="https://buy.stripe.com/prod_TJtceEOGnyYvh1"
              className={`block w-full py-4 px-6 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-full text-center transition-all duration-300 ${isHovered ? 'scale-[1.02]' : ''}`}
            >
              Pre-Order for $29
            </a>

            <div className="mt-6 text-center">
              <p className="text-sm text-neutral-500">
                <span className="font-medium text-neutral-700">247 spots</span> reserved · Limited availability
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-neutral-500 font-light">
              Your pre-order secures exclusive benefits and helps us create products that honor both your skin and our planet. Questions?{' '}
              <a href="#contact" className="text-primary-500 hover:text-primary-600 underline">
                Reach out
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}