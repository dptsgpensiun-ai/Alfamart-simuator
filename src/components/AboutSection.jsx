import { useRef, useState } from 'react'
import { AlertCircle, ChevronLeft, ChevronRight, Download } from 'lucide-react'
import { about, features, game, screenshots } from '../data/siteConfig.js'
import PixelIcon from './PixelIcon.jsx'
import { btnPrimary } from '../utils/ui.js'

export default function AboutSection() {
  const shots = screenshots.slice(0, 3)
  const [activeShot, setActiveShot] = useState(0)
  const [notice, setNotice] = useState(false)
  const galleryTrack = useRef(null)
  const ready = Boolean(game.downloadUrl)

  return (
    <section id="about" className="scroll-mt-20 border-b-2 border-[#1B1033] bg-[#F1EDE2]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="relative mx-auto max-w-5xl border-4 border-[#1B1033] bg-[#F1EDE2] px-4 pb-8 pt-12 sm:px-8 sm:pb-10 sm:pt-14">
          <h2 className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 border-4 border-[#1B1033] bg-[#E3262E] px-5 py-2 font-pixel text-sm leading-relaxed text-[#FFC72C] shadow-[4px_4px_0px_#1B1033] sm:px-8 sm:text-xl">
            Tentang Game
          </h2>
          <h1 className="text-center font-pixel text-base leading-relaxed text-[#C92B32] sm:text-xl">{game.name}</h1>
          <p className="mx-auto mt-2 max-w-3xl text-center leading-relaxed">{about.summary}</p>
          <p className="mx-auto mt-1 max-w-3xl text-center leading-relaxed">{about.goal}</p>
          <p className="mt-3 text-center text-sm">Unduh sekarang untuk mulai bermain dan berlatih numerasi!</p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {ready ? (
              <a href={game.downloadUrl} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} text-sm`}>
                <Download size={18} aria-hidden="true" /> Download Game
              </a>
            ) : (
              <button type="button" onClick={() => setNotice(true)} className={`${btnPrimary} text-sm`}>
                <Download size={18} aria-hidden="true" /> Download Game
              </button>
            )}
            <a
              href="#fitur"
              className="inline-flex items-center justify-center border-4 border-[#1B1033] bg-[#FFF8E7] px-4 py-2 font-pixel text-[10px] leading-relaxed text-[#1B1033] shadow-[4px_4px_0px_#1B1033] transition-transform hover:-translate-y-0.5"
            >
              Pelajari Lebih
            </a>
          </div>
          <div aria-live="polite">
            {notice && !ready && (
              <p className="mx-auto mt-4 flex max-w-sm gap-2 border-4 border-[#1B1033] bg-[#FFC72C] p-3 text-sm font-bold">
                <AlertCircle size={18} className="shrink-0" aria-hidden="true" />
                Tautan unduhan belum tersedia. Silakan coba lagi nanti.
              </p>
            )}
          </div>

          <div className="mx-auto mt-6 max-w-4xl border-4 border-[#1B1033] bg-[#1B1033] p-2 sm:p-3">
            <div className="border-4 border-[#1B1033] bg-[#FFF3C4] p-1 sm:p-2">
              <div
                ref={galleryTrack}
                className="gallery-track flex snap-x snap-mandatory overflow-x-auto scroll-smooth"
                onScroll={() => {
                  const track = galleryTrack.current
                  if (track) setActiveShot(Math.round(track.scrollLeft / track.clientWidth))
                }}
                aria-label="Screenshot gameplay"
                role="region"
              >
                {shots.map((shot, index) => (
                  <div
                    key={shot.src}
                    className="flex w-full shrink-0 snap-center items-center justify-center"
                    aria-label={`Screenshot ${index + 1} dari ${shots.length}`}
                    role="group"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className="mx-auto block max-h-[65vh] w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Navigasi screenshot">
            <button
              type="button"
              onClick={() =>
                galleryTrack.current?.scrollTo({
                  left: galleryTrack.current.clientWidth * Math.max(activeShot - 1, 0),
                  behavior: 'smooth',
                })
              }
              disabled={activeShot === 0}
              aria-label="Screenshot sebelumnya"
              className="flex h-11 w-11 items-center justify-center border-4 border-[#1B1033] bg-[#FFF8E7] shadow-[3px_3px_0px_#1B1033] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            {shots.map((shot, index) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => galleryTrack.current?.scrollTo({ left: galleryTrack.current.clientWidth * index, behavior: 'smooth' })}
                aria-label={`Tampilkan screenshot ${index + 1}`}
                aria-current={activeShot === index ? 'true' : undefined}
                className={`flex h-11 w-11 items-center justify-center border-4 border-[#1B1033] font-pixel text-xs shadow-[3px_3px_0px_#1B1033] ${
                  activeShot === index ? 'bg-[#1B1033] text-[#FFF8E7]' : 'bg-[#FFF8E7]'
                }`}
              >
                {index + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                galleryTrack.current?.scrollTo({
                  left: galleryTrack.current.clientWidth * Math.min(activeShot + 1, shots.length - 1),
                  behavior: 'smooth',
                })
              }
              disabled={activeShot === shots.length - 1}
              aria-label="Screenshot berikutnya"
              className="flex h-11 w-11 items-center justify-center border-4 border-[#1B1033] bg-[#FFF8E7] shadow-[3px_3px_0px_#1B1033] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

      </div>
      <div
        id="fitur"
        className="border-t-2 border-[#1B1033] bg-[#F1EDE2] py-10"
      >
        <div className="mx-auto max-w-6xl px-4">
          <p className="mx-auto w-fit border-4 border-[#1B1033] bg-[#E3262E] px-6 py-2 font-pixel text-xs leading-relaxed text-[#FFC72C] shadow-[4px_4px_0px_#1B1033] sm:text-sm">
            Fitur Utama
          </p>
          <h2 className="mt-6 text-center font-pixel text-lg leading-relaxed text-[#C92B32] sm:text-2xl">
            ALFAMART SIMULATOR
          </h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => (
              <li
                key={feature.title}
                className="flex min-h-[216px] flex-col border-2 border-[#1B1033] bg-white p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#1B1033] bg-white shadow-[3px_3px_0px_#1B1033]"
                  >
                    <PixelIcon name={feature.icon} />
                  </span>
                  <h3 className="text-base font-bold leading-snug">{feature.title}</h3>
                </div>
                <p className="mt-4 text-xs leading-relaxed">{feature.text}</p>
                <div className="mt-auto flex items-center gap-3 pt-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[#1B1033] bg-[#FFF8E7] font-pixel text-[10px]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <span className="block text-xs font-bold">{feature.label}</span>
                    <span className="mt-0.5 block text-xs text-[#555]">{feature.category}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
