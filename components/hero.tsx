"use client"

import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(/hero2.jpg?height=1080&width=1920)",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-3">
          <p className="text-xs md:text-sm font-semibold text-secondary uppercase tracking-widest">
            Founded January 1st, 2020
          </p>

          <h1 className="text-3xl md:text-5xl font-bold text-white">EMINENT GENTS INTERNATIONAL CLUB</h1>

          <p className="text-lg md:text-xl text-white/90 font-semibold">Great Eminent... Great</p>

          <p className="text-sm md:text-base text-white/80 max-w-2xl mx-auto">Empowerment & Knowledge</p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-6">
            <Link href="/about" className="btn-primary">
              Learn More
            </Link>
            <Link href="/contact" className="btn-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
