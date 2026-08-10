import { Calendar, MapPin } from "lucide-react"

const experiences = [
  {
    title: "College Representative",
    company: "Code for Change",
    period: "Feb 2026 – Present",
    location: "Kathmandu, Nepal",
    description: [
      "Represent the organization at Tribhuvan University (IOST), driving awareness of technology-for-social-good initiatives among 100+ students",
      "Coordinate cross-functional projects and workshops bridging technical skill-building with real-world community impact",
      "Facilitate communication between student developers and stakeholders, improving delivery timelines",
    ],
  },
  {
    title: "Full-Stack Developer (Freelance)",
    company: "Upwork & Independent Projects",
    period: "Mar 2024 – Present",
    location: "Kathmandu, Nepal",
    description: [
      "Designed and developed full-stack web applications using React.js and Node.js, ensuring scalability and optimal user experience",
      "Architected and integrated RESTful APIs, enabling seamless data flow between frontend and backend systems",
      "Owned complete project lifecycle from requirements gathering and system design to deployment and post-launch iteration",
      "Collaborated directly with clients to deliver solutions on time and within scope, earning repeat business",
    ],
  },
]

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-20 bg-background px-4 md:px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-10 md:mb-14 text-center md:text-left border-b-4 border-white pb-4 md:pb-6">
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase tracking-tight mb-2 md:mb-3 text-white leading-tight break-words">
            EXPERIENCE & ACHIEVEMENTS
          </h2>
          <p className="text-xs md:text-sm text-white font-bold max-w-2xl border-l-4 border-white pl-4 md:pl-6">
            Technical expertise combined with real-world impact and continuous learning
          </p>
        </div>

        <div>
          {/* Experience */}
          <div>
            <h3 className="text-lg md:text-2xl font-black mb-4 md:mb-5 uppercase tracking-wider border-b-4 border-white pb-3 md:pb-4 text-white">PROFESSIONAL EXPERIENCE</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {experiences.map((exp, index) => (
              <div key={index} className="border-2 md:border-3 border-border bg-card p-4 md:p-5 shadow-[6px_6px_0_var(--primary)]">
                <h4 className="text-lg md:text-xl font-black text-white mb-2 uppercase">{exp.title}</h4>
                <div className="flex flex-wrap gap-3 md:gap-4 mb-3 md:mb-4 text-white font-bold text-xs md:text-sm">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 md:w-4 md:h-4" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 md:w-4 md:h-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>
                <p className="text-card-foreground font-bold mb-3 bg-secondary inline-block px-2 py-1 text-xs md:text-sm">{exp.company}</p>
                <ul className="space-y-2">
                  {exp.description.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-white text-xs md:text-sm leading-relaxed flex items-start font-bold">
                      <span className="mr-2 flex-shrink-0">▪</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
