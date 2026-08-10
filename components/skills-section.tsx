'use client'

import { useState, useEffect } from "react"

const skillCategories = [
  {
    category: "Frontend",
    direction: "left",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Responsive Design"]
  },
  {
    category: "Backend",
    direction: "right",
    skills: ["Node.js", "Python", "Express.js", "RESTful APIs", "Authentication", "SQL", "MongoDB", "Database Design"]
  },
  {
    category: "Data & AI",
    direction: "left",
    skills: ["Python (Data)", "Pandas", "Machine Learning", "Data Visualization", "Feature Engineering", "Statistics", "NumPy", "Scikit-learn"]
  },
  {
    category: "Tools & Platforms",
    direction: "right",
    skills: ["Git & GitHub", "Firebase", "AWS", "Vercel", "Docker", "VS Code", "Figma", "Postman"]
  }
]

export default function SkillsSection() {
  // Removed animation states - keep all visible by default

  return (
    <section id="skills" className="relative py-16 md:py-20 px-4 md:px-6 bg-black">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 text-center md:text-left border-b-4 border-white pb-4 md:pb-6">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight mb-2 md:mb-4 text-white">
            TECHNICAL ARSENAL
          </h2>
          <p className="text-sm md:text-base font-bold text-white max-w-2xl border-l-4 border-white pl-4 md:pl-6">
            Tools and technologies that power my development
          </p>
        </div>

        {/* Marquee Skill Categories */}
        <div className="space-y-8 md:space-y-10">
          {skillCategories.map((category, idx) => (
            <div key={idx}>
              {/* Category Label */}
              <div className="flex items-center gap-2 sm:gap-4 mb-4 md:mb-5 py-1 min-w-0">
                <div className="h-1 w-4 sm:w-6 shrink-0 bg-white"></div>
                <h3 className="min-w-0 flex-1 text-lg sm:text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight sm:tracking-wide text-center leading-tight text-white">
                  {category.category}
                </h3>
                <div className="h-1 w-4 sm:w-6 shrink-0 bg-white"></div>
              </div>

              {/* Marquee Container */}
              <div className="w-full min-w-0 overflow-hidden border-2 md:border-4 border-white bg-black">
                <div className={category.direction === 'left' ? 'marquee-left' : 'marquee-right'}>
                  <div className="flex w-max gap-2 md:gap-4 whitespace-nowrap py-2 md:py-4">
                    {[...category.skills, ...category.skills].map((skill, skillIdx) => (
                      <div
                        key={`${skill}-${skillIdx}`}
                        className="flex-shrink-0 px-2.5 sm:px-4 md:px-6 py-1.5 sm:py-2 md:py-3 border-2 border-white bg-black text-white hover:bg-white hover:text-black transition-all duration-300 cursor-pointer"
                      >
                        <span className="text-[10px] sm:text-xs md:text-sm font-black uppercase tracking-tight block">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  )
}
