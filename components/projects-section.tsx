"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Hunt Me Job Platform",
    description:
      "Job-hunting platform featuring job listings, advanced filters, and responsive user interface for job seekers.",
    url: "https://hunt-mejob.vercel.app/",
    image: "/images/jobhunt-project.png",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Library Management System",
    description:
      "Complete CRUD-based system for managing books, students, and borrowing records, improving efficiency in library operations.",
    url: "https://crud-vert-theta.vercel.app/",
    image: "/images/library-management.png",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Basico - Productivity Web App",
    description:
      "Multi-feature website providing daily utilities such as WiFi speed test, currency converter, to-do list, grocery tracker, and more.",
    url: "https://basico-zeta.vercel.app/",
    image: "/images/basico-dashboard.png",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Smit Gifts E-commerce",
    description:
      "Full-stack e-commerce platform with product catalog, cart system, and order management tailored for a gift-selling company.",
    url: "https://smit-gift-react-99d4.vercel.app/",
    image: "/images/smit-gifts.png",
    tags: ["React", "Node.js", "Express"],
  },
  {
    title: "Wrouple - Crypto Trading",
    description:
      "Cryptocurrency trading platform with real-time market data, portfolio tracking, and secure transaction management.",
    url: "#",
    image: "/images/wrouple-crypto.png",
    tags: ["React", "TypeScript", "Web3"],
  },
]

export default function ProjectsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="projects" className="py-16 md:py-20 px-4 md:px-6 bg-black">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12 md:mb-14 text-center md:text-left border-b-4 border-white pb-4 md:pb-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight mb-2 md:mb-4 text-white">
            FEATURED PROJECTS
          </h2>
          <p className="text-xs md:text-sm text-white font-bold max-w-2xl border-l-4 border-white pl-4 md:pl-6">
            Full-stack web applications and platforms built with modern technologies
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border-3 md:border-4 border-white bg-black overflow-hidden hover:scale-102 transition-all duration-300 group"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="relative h-40 md:h-48 overflow-hidden border-b-3 md:border-b-4 border-white">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  style={{
                    transform: hoveredIndex === index ? "scale(1.1)" : "scale(1)",
                  }}
                />
                <div className="absolute inset-0 bg-black/40" />
              </div>

              <div className="p-8 space-y-6">
                <h3 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-wide text-white leading-tight">{project.title}</h3>
                <p className="text-white font-bold text-base leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-3 py-2 border-2 border-white text-white font-bold text-xs uppercase hover:bg-white hover:text-black transition-all duration-300">
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full px-6 py-3 bg-white text-black border-4 border-white font-black uppercase hover:bg-black hover:text-white transition-all duration-300 text-center tracking-wider"
                >
                  <ExternalLink className="w-4 h-4 mr-2 inline" />
                  VIEW LIVE
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
