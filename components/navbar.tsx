"use client"

import { useState, useEffect } from "react"
import { Download, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const downloadCV = () => {
    const link = document.createElement("a")
    link.href = "/Bishwas_Pandey_CV.pdf"
    link.download = "Bishwas_Pandey_CV.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "bg-black py-2" : "bg-black py-4"}`} style={{ borderBottom: 'none' }}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between max-w-7xl">
        {/* Logo */}
        <button onClick={() => scrollToSection("home")} className="flex items-center gap-2 md:gap-3 group flex-shrink-0">
          <div className="w-10 h-10 md:w-12 md:h-12 border-3 md:border-4 border-white bg-black flex items-center justify-center font-black text-white hover:bg-white hover:text-black transition-all duration-300 hover:scale-110 text-xs md:text-sm">
            BP
          </div>
          <span className="text-lg md:text-2xl font-black text-white group-hover:text-white transition-colors uppercase hidden sm:inline">BISHWAS</span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          <div className="flex items-center gap-6 lg:gap-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-xs lg:text-sm text-white hover:bg-white hover:text-black px-2 py-1 transition-all duration-200 font-bold uppercase tracking-wider"
            >
              HOME
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-xs lg:text-sm text-white hover:bg-white hover:text-black px-2 py-1 transition-all duration-200 font-bold uppercase tracking-wider"
            >
              ABOUT
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-xs lg:text-sm text-white hover:bg-white hover:text-black px-2 py-1 transition-all duration-200 font-bold uppercase tracking-wider"
            >
              SKILLS
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-xs lg:text-sm text-white hover:bg-white hover:text-black px-2 py-1 transition-all duration-200 font-bold uppercase tracking-wider"
            >
              PROJECTS
            </button>
            <button
              onClick={() => scrollToSection("experience")}
              className="text-xs lg:text-sm text-white hover:bg-white hover:text-black px-2 py-1 transition-all duration-200 font-bold uppercase tracking-wider"
            >
              EXPERIENCE
            </button>
            <button
              onClick={() => scrollToSection("certificates")}
              className="text-xs lg:text-sm text-white hover:bg-white hover:text-black px-2 py-1 transition-all duration-200 font-bold uppercase tracking-wider"
            >
              CERTIFICATIONS
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-xs lg:text-sm text-white hover:bg-white hover:text-black px-2 py-1 transition-all duration-200 font-bold uppercase tracking-wider"
            >
              CONTACT
            </button>
          </div>
          
          <button 
            onClick={downloadCV} 
            className="px-4 lg:px-6 py-2 lg:py-3 border-3 lg:border-4 border-white bg-black text-white font-black uppercase hover:bg-white hover:text-black transition-all duration-300 hover:scale-105 flex items-center gap-2 text-xs lg:text-sm tracking-wider flex-shrink-0"
          >
            <Download className="w-4 h-4 lg:w-5 lg:h-5" />
            CV
          </button>
        </div>

        <div className="md:hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black focus-visible:ring-0 focus-visible:ring-offset-0"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 w-full max-w-full bg-black border-t-2 border-white">
          <div className="container mx-auto px-4 py-4 space-y-2">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black transition-colors font-bold py-2 px-2 text-xs uppercase tracking-wider"
            >
              HOME
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black transition-colors font-bold py-2 px-2 text-xs uppercase tracking-wider"
            >
              ABOUT
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="block w-full text-left text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black transition-colors font-bold py-2 px-2 text-xs uppercase tracking-wider"
            >
              SKILLS
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="block w-full text-left text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black transition-colors font-bold py-2 px-2 text-xs uppercase tracking-wider"
            >
              PROJECTS
            </button>
            <button
              onClick={() => scrollToSection("experience")}
              className="block w-full text-left text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black transition-colors font-bold py-2 px-2 text-xs uppercase tracking-wider"
            >
              EXPERIENCE
            </button>
            <button
              onClick={() => scrollToSection("certificates")}
              className="block w-full text-left text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black transition-colors font-bold py-2 px-2 text-xs uppercase tracking-wider"
            >
              CERTIFICATES
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left text-white hover:bg-white hover:text-black focus-visible:bg-white focus-visible:text-black transition-colors font-bold py-2 px-2 text-xs uppercase tracking-wider"
            >
              CONTACT
            </button>
            <button 
              onClick={downloadCV} 
              className="w-full px-4 py-2 border-3 border-white bg-black text-white font-black uppercase hover:bg-white hover:text-black transition-all duration-300 mt-4 flex items-center justify-center gap-2 text-xs tracking-wider"
            >
              <Download className="w-4 h-4" />
              DOWNLOAD CV
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
