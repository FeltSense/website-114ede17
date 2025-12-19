import Link from 'next/link';
import Image from 'next/image';

export default function CTA() {
  return (
    <section id="cta" className="relative py-32 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/cta-guarantee-background-1766167124501.png"
          alt="Natural skincare background"
          fill
          className="object-cover"
          sizes="100vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/95 to-primary-500/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-6xl font-light text-white mb-6 tracking-tight">
          Your skin's transformation
          <br />
          <span className="font-semibold">starts today</span>
        </h2>
        
        <p className="text-xl md:text-2xl text-white/90 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
          Join thousands who've discovered the power of sustainable, science-backed skincare. 
          Your glow—and the planet—will thank you.
        </p>

        <Link 
          href="#pricing"
          className="inline-flex items-center justify-center px-12 py-5 text-lg font-medium text-primary-500 bg-white rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 ease-out"
        >
          Start Your Glow Journey
        </Link>

        <p className="mt-8 text-white/80 text-sm font-light">
          30-day money-back guarantee • Free shipping on orders over $50
        </p>
      </div>
    </section>
  );
}