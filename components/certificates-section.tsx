"use client"

import { useState } from "react"
import Image from "next/image"

interface Certificate {
  id: string
  title: string
  issuer: string
  date: string
  imageUrl: string
  category: string
  credentialUrl?: string
}

const certificates: Certificate[] = [
  {
    id: "1",
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "Apr 12, 2026",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IBM%20certificate_page-0001-2jJEcfb7e86lssXfTZu0mVnv3fFWwQ.jpg",
    category: "AI/ML",
    credentialUrl: "https://www.credly.com/badges/b712b5fe-0046-41cc-8851-62c370f9e52f"
  },
  {
    id: "2",
    title: "7 Days Robotics Training",
    issuer: "National School of Sciences & Engineers Vlogs",
    date: "Mar 8, 2025",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CamScanner%2019-11-2025%2008.31-9yEOGgiIAtcqmZXiwwAnMd6jUOUPEa.jpg",
    category: "Robotics"
  },
  {
    id: "3",
    title: "CodeCraft: School Coding Challenge - 1st Position",
    issuer: "National School of Sciences",
    date: "Mar 8, 2025",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CamScanner%2019-11-2025%2008.30-I9oQy4nWn007Ikt85nZmTC4Hdboo6V.jpg",
    category: "Competition"
  },
  {
    id: "4",
    title: "Data Visualization",
    issuer: "Kaggle",
    date: "Jan 20, 2026",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bishwas%20Pandey%20-%20Data%20Visualization-fGsQdM07f3DvyAc1hoLInPagBOTG5u.png",
    category: "Data Science"
  },
  {
    id: "5",
    title: "SQL (Advanced) - Certificate of Accomplishment",
    issuer: "HackerRank",
    date: "Dec 6, 2025",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/sql_advanced%20certificate-J5Pr6m9znBtHsOHWSEpLD06L5WW7ew.jpg",
    category: "Database"
  },
  {
    id: "6",
    title: "Feature Engineering",
    issuer: "Kaggle",
    date: "Jan 29, 2026",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bishwas%20Pandey%20-%20Feature%20Engineering-KfYF7m8jfcEooLiDWWSqoG3j2LgXlK.png",
    category: "Data Science"
  },
  {
    id: "7",
    title: "Software Engineer - Role Certification",
    issuer: "HackerRank",
    date: "Jul 20, 2026",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/software_engineer%20certificate_page-0001-X6P085WBTGoP6690yHalTf3djAuw3t.jpg",
    category: "Engineering"
  },
  {
    id: "8",
    title: "APEX EcoSprint 2025",
    issuer: "APEX Health & APEX College",
    date: "Feb 8, 2025",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CamScanner%2019-11-2025%2008.34-4kQK22yq2iuDbCNIgwB6MLA2FqFVUY.jpg",
    category: "Wellness"
  },
  {
    id: "9",
    title: "Model Context Protocol: Advanced Topics",
    issuer: "Anthropic",
    date: "Apr 25, 2026",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/certificate-38kvvdikimdu-1777134276_page-0001-B8kGK9jNVCPyZIF5uOSI1e88t5qwmV.jpg",
    category: "AI/ML"
  },
  {
    id: "10",
    title: "Claude 101",
    issuer: "Anthropic",
    date: "Apr 25, 2026",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/certificate-w5rutk7kbjto-1777133630_page-0001-8jla16NgLizzbjWgi2PFqEvxW3yBHi.jpg",
    category: "AI/ML"
  },
  {
    id: "11",
    title: "Python",
    issuer: "Kaggle",
    date: "Nov 18, 2025",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bishwas%20Pandey%20-%20Python-CXDSeHprSQUHVHXeIMqe856exlunfZ.png",
    category: "Programming"
  },
  {
    id: "12",
    title: "Pandas",
    issuer: "Kaggle",
    date: "Dec 6, 2025",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bishwas%20Pandey%20-%20Pandas-X1Owq4eq5ZBs6FS6zKkuUGV4KwKVxG.png",
    category: "Data Science"
  },
  {
    id: "13",
    title: "Career Development Session",
    issuer: "Code for Change Kathmandu & TechAxis",
    date: "2025",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/29-wWlvRQTguc2ZgmC40yi0XUv1rvllxF.png",
    category: "Professional Development"
  },
  {
    id: "14",
    title: "Project Management Fundamentals",
    issuer: "Code for Change Kathmandu",
    date: "2025",
    imageUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-CKd7bpovUdSx3M7uwfrZtTa7oxx7qV.png",
    category: "Professional Development"
  }
]

const categories = ["All", "AI/ML", "Data Science", "Programming", "Engineering", "Database", "Competition", "Professional Development", "Robotics", "Wellness"]

export default function CertificatesSection() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredCerts = activeCategory === "All" 
    ? certificates 
    : certificates.filter(cert => cert.category === activeCategory)

  return (
    <section id="certificates" className="py-16 md:py-20 px-4 bg-black">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 md:mb-14 border-b-4 border-white pb-4 md:pb-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase mb-3 md:mb-4 text-white">
            CERTIFICATIONS
          </h2>
          <p className="text-xs md:text-sm text-white font-bold max-w-2xl border-l-4 border-white pl-4 md:pl-6">
            Professional certifications and skill validations from industry-leading platforms
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 md:mb-10 overflow-x-auto pb-2">
          <div className="flex gap-2 flex-nowrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 md:px-6 py-2 md:py-3 font-black uppercase text-xs md:text-sm whitespace-nowrap transition-all duration-300 border-3 ${
                  activeCategory === category
                    ? "bg-white text-black border-white"
                    : "bg-black text-white border-white hover:bg-white hover:text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="group border-3 md:border-4 border-white bg-black p-0 overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-102"
              style={{ boxShadow: '3px 3px 0px rgba(255,255,255,0.1)' }}
            >
              {/* Certificate Image */}
              <div className="relative w-full h-40 sm:h-48 overflow-hidden bg-white">
                <Image
                  src={cert.imageUrl}
                  alt={cert.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Certificate Info */}
              <div className="p-3 md:p-4">
                <div className="inline-block mb-2 px-2 py-1 bg-white text-black border-2 border-white font-black text-xs uppercase">
                  {cert.category}
                </div>
                
                <h3 className="text-sm md:text-base font-black text-white mb-1 leading-tight">
                  {cert.title}
                </h3>
                
                <p className="text-xs md:text-sm font-bold text-white mb-2 border-b-2 border-white pb-2">
                  {cert.issuer}
                </p>
                
                <p className="text-xs text-white font-bold mb-3">
                  📅 {cert.date}
                </p>

              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <div className="border-3 md:border-4 border-white p-4 md:p-6 text-center bg-black">
            <div className="text-2xl md:text-4xl font-black text-white mb-1">14</div>
            <div className="text-xs md:text-sm font-bold text-white uppercase">Certs</div>
          </div>
          <div className="border-3 md:border-4 border-white p-4 md:p-6 text-center bg-black">
            <div className="text-2xl md:text-4xl font-black text-white mb-1">10</div>
            <div className="text-xs md:text-sm font-bold text-white uppercase">Skills</div>
          </div>
          <div className="border-3 md:border-4 border-white p-4 md:p-6 text-center bg-black">
            <div className="text-2xl md:text-4xl font-black text-white mb-1">5</div>
            <div className="text-xs md:text-sm font-bold text-white uppercase">Awards</div>
          </div>
          <div className="border-3 md:border-4 border-white p-4 md:p-6 text-center bg-black">
            <div className="text-2xl md:text-4xl font-black text-white mb-1">26</div>
            <div className="text-xs md:text-sm font-bold text-white uppercase">Latest</div>
          </div>
        </div>
      </div>
    </section>
  )
}
