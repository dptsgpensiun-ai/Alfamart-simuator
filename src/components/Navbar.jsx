import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { btnSecondary } from '../utils/ui.js'
import PixelLogo from './PixelLogo.jsx'

const links = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#about', label: 'About' },
  { href: '#kuis', label: 'Kuis' },
  { href: '#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#1B1033] bg-[#FFF8E7]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3" aria-label="Navigasi utama">
        <a href="#beranda" className="flex items-center gap-3">
          <PixelLogo />
          <span className="font-pixel text-[10px] leading-relaxed sm:text-xs">
            ALFAMART <span className="text-[#E3262E]">SIMULATOR</span>
          </span>
        </a>

        <ul className="hidden gap-8 font-pixel text-xs md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="border-b-4 border-transparent py-1 hover:border-[#E3262E]">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`${btnSecondary} !px-2 !py-2 md:!hidden`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <ul className="border-t-4 border-[#1B1033] font-pixel text-xs md:hidden">
          {links.map((link) => (
            <li key={link.href} className="border-b-4 border-[#1B1033] last:border-b-0">
              <a href={link.href} onClick={() => setOpen(false)} className="block px-4 py-4 hover:bg-[#FFC72C]">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
