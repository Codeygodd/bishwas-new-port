"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section
      id="home"
      className="relative flex items-center justify-center overflow-hidden bg-black px-4 py-20 md:py-28 lg:py-36"
    >
      {/* subtle background grid — ties to the engineering/precision identity */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container relative z-10 mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
          {/* Left - Image */}
          <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
            <div
              className="relative w-56 h-72 sm:w-60 sm:h-76 md:w-64 md:h-80 lg:w-72 lg:h-96 opacity-0 animate-[fadeSlideUp_0.6s_ease-out_0.1s_forwards]"
            >
              {/* corner brackets — signature framing device */}
              <span className="absolute -top-2 -left-2 h-6 w-6 border-t-2 border-l-2 border-white z-20" />
              <span className="absolute -top-2 -right-2 h-6 w-6 border-t-2 border-r-2 border-white z-20" />
              <span className="absolute -bottom-2 -left-2 h-6 w-6 border-b-2 border-l-2 border-white z-20" />
              <span className="absolute -bottom-2 -right-2 h-6 w-6 border-b-2 border-r-2 border-white z-20" />

              <div
                className="relative h-full w-full overflow-hidden border-2 border-white bg-black transition-transform duration-500 hover:scale-[1.02] md:border-3"
                style={{ boxShadow: "5px 5px 0px rgba(255,255,255,0.1)" }}
              >
                <Image
                  src="/images/bishwas-photo.png"
                  alt="Bishwas Pandey"
                  fill
                  className="object-cover grayscale-[15%]"
                  priority
                />
              </div>

              {/* availability status — real content, one accent color, used once */}
              <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap border border-white/30 bg-black px-3 py-1.5 lg:left-4 lg:translate-x-0">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                  Available for work
                </span>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 space-y-4 text-center lg:order-2 lg:text-left">
            <div
              className="space-y-1 opacity-0 animate-[fadeSlideUp_0.6s_ease-out_0.25s_forwards]"
            >
              <h1 className="text-3xl font-black leading-[0.95] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
                <span className="block text-white">I&apos;M</span>
                <span className="block text-white">BISHWAS</span>
                <span className="mt-2 inline-block border-2 border-white px-3 py-1 text-white md:border-3">
                  PANDEY
                  <span className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[2px] animate-[blink_1s_step-end_infinite] bg-white align-middle" />
                </span>
              </h1>

              <p className="mt-3 text-base font-black uppercase tracking-wider text-white md:text-lg">
                Full-Stack Engineer &amp; Data Scientist
              </p>
            </div>

            <p
              className="mx-auto max-w-lg border-l-2 border-white pl-3 text-xs font-bold leading-relaxed text-white/90 opacity-0 animate-[fadeSlideUp_0.6s_ease-out_0.4s_forwards] md:border-l-3 md:pl-4 md:text-sm lg:mx-0"
            >
              Crafting digital experiences with React, Node.js, and cloud platforms. 2+ years freelance experience. Passionate about scalable solutions.
            </p>

            <div
              className="flex flex-col justify-center gap-2 pt-4 opacity-0 animate-[fadeSlideUp_0.6s_ease-out_0.55s_forwards] sm:flex-row md:gap-3 md:pt-5 lg:justify-start"
            >
              <button
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                className="border-2 border-white bg-white px-4 py-2 text-xs font-black uppercase tracking-tight text-black transition-all duration-300 hover:scale-105 hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:border-3 md:px-6 md:py-3 md:text-sm"
              >
                View Work
              </button>
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="border-2 border-white bg-black px-4 py-2 text-xs font-black uppercase tracking-tight text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:border-3 md:px-6 md:py-3 md:text-sm"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          [class*="animate-"] { animation: none !important; opacity: 1 !important; }
        }
      `}</style>
    </section>
  )
}