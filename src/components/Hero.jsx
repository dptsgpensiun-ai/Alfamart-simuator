import { btnPrimary } from '../utils/ui.js'

export default function Hero() {
  return (
    <section id="beranda" className="relative isolate scroll-mt-20 overflow-hidden border-b-4 border-[#1B1033] bg-[#2B1B4B]">
      <img
        src="/hero.jpg"
        alt=""
        width="1600"
        height="900"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[78%_center]"
      />
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/hero.jpg"
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[78%_center] motion-reduce:hidden"
      >
        <source src="/hero-background.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1B1033]/90 via-[#1B1033]/60 to-[#1B1033]/10 md:bg-gradient-to-r md:from-[#1B1033]/90 md:via-[#1B1033]/55 md:to-transparent" />

      <div className="flex min-h-[600px] items-start px-5 py-14 sm:px-5 md:min-h-[640px] md:items-center md:px-[70px] md:py-20">
        <div className="max-w-3xl md:-translate-y-5">
          <h1 className="w-fit origin-left font-pixel text-5xl leading-[1.2] text-white [transform:scaleX(.94)] [text-shadow:3px_0_#1B1033,-3px_0_#1B1033,0_3px_#1B1033,0_-3px_#1B1033,5px_5px_0_#1B1033] sm:text-6xl">
            ALFAMART
            <br />
            <span className="text-[#FFC72C]">SIMULATOR</span>
          </h1>
          <div className="mt-6 flex flex-wrap gap-5">
            <a href="#about" className={`${btnPrimary} !px-6 border-[#FFC72C] !text-[#FFC72C]`}>
              MAIN SEKARANG <span aria-hidden="true">▶</span>
            </a>
            <a
              href="#fitur"
              className="inline-flex items-center justify-center border-4 border-white bg-[#1B1033] px-[22px] py-3 font-pixel text-xs leading-relaxed text-white shadow-[4px_4px_0px_#1B1033] transition-transform hover:-translate-y-0.5"
            >
              LIHAT FITUR
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
