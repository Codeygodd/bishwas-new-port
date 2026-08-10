export default function AboutSection() {
  return (
    <section id="about" className="relative py-16 md:py-24 lg:py-32 px-4 md:px-6 bg-black">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 text-center md:text-left border-b-4 border-white pb-6 md:pb-8">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight mb-4 md:mb-6 text-white">
            ABOUT ME
          </h2>
          <p className="text-sm md:text-base text-white font-bold max-w-2xl border-l-4 border-white pl-4 md:pl-6">
            Full-Stack Engineer, Data Scientist, & Continuous Learner
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left - Content */}
          <div className="space-y-6 md:space-y-8">
            <div className="space-y-4 md:space-y-6">
              <p className="text-sm md:text-lg text-white font-bold leading-relaxed border-l-4 border-white pl-4 md:pl-6">
                I&apos;m a Full-Stack Software Engineer from Kathmandu, Nepal, currently pursuing my B.Sc. in Computer Science and Information Technology at Tribhuvan University&apos;s Institute of Science and Technology (IOST).
              </p>

              <p className="text-sm md:text-lg text-white font-bold leading-relaxed border-l-4 border-white pl-4 md:pl-6">
                With <span className="bg-white text-black px-2 py-1 text-xs md:text-sm">2+ YEARS</span> of freelance experience, I&apos;ve designed and deployed 10+ full-stack web applications for global clients. I specialize in building scalable architectures, RESTful APIs, and user-centric interfaces.
              </p>

              <p className="text-sm md:text-lg text-white font-bold leading-relaxed border-l-4 border-white pl-4 md:pl-6">
                Beyond web development, I&apos;m passionate about data science and AI, with hands-on experience in Python, SQL, and machine learning fundamentals. I believe in continuous learning.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-3 md:gap-4 pt-4 md:pt-8">
              <div className="border-3 md:border-4 border-white bg-black p-4 md:p-6 hover:bg-white hover:text-black transition-all duration-300 hover:scale-110">
                <div className="text-2xl md:text-4xl font-black text-white mb-2">2+</div>
                <div className="text-xs md:text-sm font-bold uppercase tracking-wider">Years Exp</div>
              </div>
              <div className="border-3 md:border-4 border-white bg-black p-4 md:p-6 hover:bg-white hover:text-black transition-all duration-300 hover:scale-110">
                <div className="text-2xl md:text-4xl font-black text-white mb-2">10+</div>
                <div className="text-xs md:text-sm font-bold uppercase tracking-wider">Projects</div>
              </div>
              <div className="border-3 md:border-4 border-white bg-black p-4 md:p-6 hover:bg-white hover:text-black transition-all duration-300 hover:scale-110">
                <div className="text-2xl md:text-4xl font-black text-white mb-2">13+</div>
                <div className="text-xs md:text-sm font-bold uppercase tracking-wider">Certs</div>
              </div>
              <div className="border-3 md:border-4 border-white bg-black p-4 md:p-6 hover:bg-white hover:text-black transition-all duration-300 hover:scale-110">
                <div className="text-2xl md:text-4xl font-black text-white mb-2">5★</div>
                <div className="text-xs md:text-sm font-bold uppercase tracking-wider">Rating</div>
              </div>
            </div>
          </div>

          {/* Right - Education Card */}
          <div className="relative">
            <div className="border-3 md:border-4 border-white bg-black p-6 md:p-8 space-y-6" style={{ boxShadow: '6px 6px 0px rgba(255,255,255,0.2)' }}>
              {/* Education */}
              <div>
                <h3 className="text-lg md:text-2xl font-black text-white mb-4 md:mb-6 uppercase tracking-wider border-b-4 border-white pb-3 md:pb-4">
                  EDUCATION
                </h3>
                <div className="space-y-5 md:space-y-6">
                  <div className="border-l-4 border-white pl-6">
                    <h4 className="font-black text-white text-sm md:text-base uppercase tracking-wide">B.Sc. Computer Science</h4>
                    <p className="text-white font-bold text-xs md:text-sm mt-1">Tribhuvan University • IOST</p>
                    <p className="text-white font-bold text-xs mt-2">Dec 2025 – Dec 2030</p>
                  </div>
                  <div className="border-l-4 border-white pl-6">
                    <h4 className="font-black text-white text-sm md:text-base uppercase tracking-wide">Higher Secondary</h4>
                    <p className="text-white font-bold text-xs md:text-sm mt-1">National School of Sciences</p>
                    <p className="text-white font-bold text-xs mt-2">Sep 2021 – Apr 2025</p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="border-t-4 border-white pt-4 md:pt-6">
                <p className="text-white font-black text-base md:text-lg uppercase tracking-wide">
                  📍 KATHMANDU, NEPAL
                </p>
                <p className="text-white font-bold text-xs md:text-sm mt-2 md:mt-3">
                  Always open to remote opportunities and collaborative projects across the globe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
