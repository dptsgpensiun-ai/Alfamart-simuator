import { ChevronDown, CircleHelp } from 'lucide-react'
import { faqs } from '../data/siteConfig.js'
import { badge } from '../utils/ui.js'

const questionColors = ['#54C9A5', '#69A6FF', '#FFA25E', '#FFD84D', '#E97899', '#54C9A5']

export default function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-20 border-b-4 border-[#1B1033] bg-[#FFF3C4]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:py-14">
        <div className="text-center">
          <span className={`${badge} bg-[#E3262E] text-[#FFF8E7] shadow-[4px_4px_0px_#1B1033]`}>FAQ</span>
          <h2 className="mt-5 font-pixel text-lg leading-relaxed text-[#C92B32] sm:text-2xl">
            PERTANYAAN UMUM
          </h2>
          <p className="mt-4 text-sm leading-relaxed sm:text-base">
            Temukan jawaban cepat seputar gim, pengembang, bahasa, dan cara mendownload Alfamart Simulator.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-4xl space-y-3 sm:mt-9 sm:space-y-4">
          {faqs.map(({ q, a }, index) => (
            <details key={q} className="group border-4 border-[#1B1033] bg-[#FFF8E7] shadow-[4px_4px_0px_#1B1033]">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-3.5 font-bold sm:p-4">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#1B1033]"
                  style={{ backgroundColor: questionColors[index] }}
                  aria-hidden="true"
                >
                  <CircleHelp size={18} strokeWidth={3} />
                </span>
                <span className="flex-1 text-left">{q}</span>
                <ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="border-t-4 border-[#1B1033] px-4 py-4 pl-16 leading-relaxed sm:pl-[4.25rem]">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
