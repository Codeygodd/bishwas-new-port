export default function Footer() {
  return (
    <footer className="py-8 md:py-12 bg-black px-4 md:px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
          <div className="flex items-center space-x-2 md:space-x-3">
            <div className="w-8 h-8 md:w-10 md:h-10 border-3 md:border-4 border-white bg-black flex items-center justify-center font-black text-white text-xs md:text-sm">
              BP
            </div>
            <span className="font-black text-white uppercase tracking-wider text-sm md:text-base">BISHWAS PANDEY</span>
          </div>

          <p className="text-white font-bold text-xs md:text-sm text-center md:text-right">© 2025 BISHWAS PANDEY. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  )
}
