'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const faqData: FAQItem[] = [
  {
    question: "What makes Bloom & Wild's skincare sustainable?",
    answer: "We're committed to protecting our planet at every step. Our packaging is 100% recyclable and made from post-consumer materials. We use renewable energy in production, source ingredients ethically, and for every product sold, we plant a tree. Our formulas are biodegradable and reef-safe, ensuring they're gentle on both your skin and the environment."
  },
  {
    question: "How long does it take to see results?",
    answer: "Most customers notice visible improvements within 2-4 weeks of consistent use. However, skin transformation is a journey – deeper changes like improved texture, reduced fine lines, and enhanced radiance typically become more pronounced at the 8-12 week mark. We recommend giving your skin a full cycle (90 days) to truly experience the science-backed benefits."
  },
  {
    question: "Are your products suitable for sensitive skin?",
    answer: "Absolutely! Our formulas are developed with all skin types in mind, including sensitive skin. We exclude common irritants like parabens, sulfates, synthetic fragrances, and harsh alcohols. Each product undergoes rigorous dermatological testing and pH balancing. That said, we always recommend patch testing any new skincare product before full application."
  },
  {
    question: "What's your return and satisfaction policy?",
    answer: "We stand behind our products with a 60-day satisfaction guarantee. If you're not completely delighted with your results, simply reach out to our team for a full refund – no questions asked. We also offer free returns on unopened products within 30 days of delivery. Your satisfaction and trust mean everything to us."
  },
  {
    question: "How do I know which products are right for my skin?",
    answer: "Great question! We offer a personalized skin quiz on our website that takes just 2 minutes to complete. Based on your unique concerns, skin type, and goals, we'll recommend a tailored routine. You can also book a complimentary virtual consultation with one of our skincare specialists who can guide you through product selection and usage."
  },
  {
    question: "Do you offer subscription options?",
    answer: "Yes! Our Subscribe & Bloom program offers 15% off every order, flexible delivery schedules, and early access to new launches. You can pause, skip, or cancel anytime – no commitments, just convenience. Plus, subscribers join our exclusive community with access to skincare tips, wellness content, and member-only events."
  },
  {
    question: "Are your products cruelty-free and vegan?",
    answer: "We are proudly cruelty-free and never test on animals. Most of our products are vegan, though a few contain ethically sourced honey or beeswax. Each product page clearly indicates whether it's vegan, and we're actively working toward making our entire line 100% plant-based by 2025."
  },
  {
    question: "What does 'science-backed' really mean?",
    answer: "Every ingredient in our formulas is selected based on peer-reviewed research and clinical studies demonstrating efficacy. We partner with dermatologists and biochemists to develop our products, and many undergo independent clinical trials. We share the science behind our ingredients on our blog, because we believe you deserve to understand exactly what you're putting on your skin and why it works."
  }
]

function FAQAccordion({ item, isOpen, onClick }: { item: FAQItem; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-start justify-between gap-4 text-left hover:opacity-70 transition-opacity"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium text-gray-900 pr-8">{item.question}</span>
        <span className="flex-shrink-0 mt-1">
          {isOpen ? (
            <Minus className="w-5 h-5 text-primary-500" />
          ) : (
            <Plus className="w-5 h-5 text-gray-400" />
          )}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-6' : 'max-h-0'
        }`}
      >
        <p className="text-gray-600 leading-relaxed pr-12">{item.answer}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-4">
            Questions? We're here to help
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From ingredients to impact, we believe in complete transparency. 
            Find answers to common questions below, or reach out to our team anytime.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 divide-y divide-gray-200">
          {faqData.map((item, index) => (
            <FAQAccordion
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">Still have questions?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary-500 text-white font-medium rounded-full hover:bg-primary-600 transition-colors shadow-sm"
            >
              Contact Our Team
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-gray-700 font-medium rounded-full hover:bg-gray-50 transition-colors border border-gray-200"
            >
              Book a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}