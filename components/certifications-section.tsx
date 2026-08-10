'use client'

import Image from "next/image"

const certifications = [
  {
    name: "SQL (Advanced)",
    issuer: "HackerRank",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/sql_advanced%20certificate-5DzUm8bT7ZLWVsI33SkgHJVNIZcUBm.jpg",
  },
  {
    name: "CodeCraft: School Coding Challenge",
    issuer: "National School of Sciences • 1st Position",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CamScanner%2019-11-2025%2008.30-bJqY4JuTsgHJF92rf4wRdckKJC0Tev.jpg",
  },
  {
    name: "Pandas",
    issuer: "Kaggle",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bishwas%20Pandey%20-%20Pandas-H26iBeFjvhDC5zQMduIt3qUhXoc0Q1.png",
  },
  {
    name: "Data Visualization",
    issuer: "Kaggle",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bishwas%20Pandey%20-%20Data%20Visualization-YSFVMVeNLfTtRrdbD6MaqVTqUkmmMg.png",
  },
  {
    name: "Claude 101",
    issuer: "Anthropic",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/certificate-w5rutk7kbjto-1777133630_page-0001-ODlgL9v8q4WyoCrphCprWAEgIQnumR.jpg",
  },
  {
    name: "Career Development Session",
    issuer: "Code for Change Kathmandu",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/29-rUcpD4aPcMU2qEi1c2yJqZlj3jTKVc.png",
  },
  {
    name: "Feature Engineering",
    issuer: "Kaggle",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bishwas%20Pandey%20-%20Feature%20Engineering-TvSNVQqQwxmzcKGSYxaD6NffPX2OGi.png",
  },
  {
    name: "Software Engineer",
    issuer: "HackerRank",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/software_engineer%20certificate_page-0001-nsnZ3hauYCXxvpBZukFepXZ3rjQVbY.jpg",
  },
  {
    name: "APEX EcoSprint 2025",
    issuer: "APEX Health Education",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CamScanner%2019-11-2025%2008.34-aB8L79ntC8gMSdnZB28aNRnCRf7Vls.jpg",
  },
  {
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IBM%20certificate_page-0001-Wp0G6m5yTkWXMAidpSd60wC5CXszaS.jpg",
  },
  {
    name: "7 Days Robotics Training",
    issuer: "National School of Sciences",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CamScanner%2019-11-2025%2008.31-yAb6hNMXliyfvcCmev7CKE4duIWugA.jpg",
  },
  {
    name: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/certificate-38kvvdikimdu-1777134276_page-0001-LqSPePcljyU7QyXKLJ6Jxuj8W0Xo73.jpg",
  },
  {
    name: "Python",
    issuer: "Kaggle",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bishwas%20Pandey%20-%20Python-9YYX0idOnr8xIkuYEcqBXlBlB5677M.png",
  },
]

export default function CertificationsSection() {
  return (
    <section id="certificates" className="relative py-16 md:py-20 lg:py-24 px-4 md:px-6 bg-black text-white overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 md:mb-20 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-4 leading-tight break-words">
            <span className="text-white">
              Certifications & Achievements
            </span>
          </h2>
          <p className="text-base md:text-lg text-white font-light max-w-2xl mx-auto">
            Professional certifications and recognition of technical expertise
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid w-full min-w-0 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group relative h-full"
            >
              {/* Card */}
              <div className="relative h-full bg-black border-2 border-white overflow-hidden transition duration-300 hover:bg-white hover:text-black">
                {/* Image Container */}
                <div className="relative w-full h-56 md:h-72 overflow-hidden bg-black">
                  <Image
                    src={cert.image}
                    alt={cert.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Content */}
                <div className="p-4 md:p-5">
                  <h3 className="text-base md:text-lg font-medium text-white mb-2 line-clamp-2">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-white/70 font-light">
                    {cert.issuer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
