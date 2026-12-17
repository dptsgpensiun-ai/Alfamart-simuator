import PixelLogo from './PixelLogo.jsx'

const navigation = [
  { label: 'Simulasi Kasir', href: '#beranda' },
  { label: 'Kuis Numerasi', href: '#kuis' },
  { label: 'Tentang Kami', href: '#about' },
]

const team = [
  { name: 'Rifqy', role: 'Game Developer' },
  { name: 'Faiq', role: 'Game Asset Researcher' },
  { name: 'Taufik', role: 'Web Developer' },
  { name: 'Rafa', role: 'Frontend Developer' },
]

export default function Footer() {
  return (
    <footer className="border-t-4 border-[#302845] bg-[#1B1033] text-[#E8E6EF]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.5fr_0.8fr_1fr] md:gap-12 md:py-14">
        <div>
          <a href="#beranda" className="inline-flex items-center gap-3">
            <PixelLogo size={44} />
            <span className="font-pixel text-[10px] leading-relaxed text-[#FFC72C] sm:text-xs">
              ALFAMART SIMULATOR
            </span>
          </a>
          <p className="mt-5 max-w-lg leading-relaxed text-[#E8E6EF]">
            Belajar simulasi kasir minimarket dari dasar hingga mahir dengan tantangan seru dan interaktif.
          </p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className="font-pixel text-[10px] leading-relaxed tracking-[0.18em] text-[#A7A2B8]">NAVIGASI</h2>
          <ul className="mt-5 space-y-3">
            {navigation.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <a href={href} className="font-medium hover:text-[#FFC72C]">
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-pixel text-[10px] leading-relaxed tracking-[0.18em] text-[#A7A2B8]">TIM KAMI</h2>
          <ul className="mt-5 space-y-3">
            {team.map(({ name, role }) => (
              <li key={name}>
                <span className="font-medium">{name}</span>
                <span className="text-[#A7A2B8]"> · {role}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[#403A55] pt-5 text-sm text-[#A7A2B8] md:col-span-3 md:flex md:items-center md:justify-between md:gap-6">
          <p>
            © {new Date().getFullYear()} Alfamart Simulator. Proyek pembelajaran tidak resmi. Nama dan merek Alfamart
            adalah milik pemiliknya masing-masing.
          </p>
          <p className="mt-3 shrink-0 md:mt-0">Dibuat untuk keperluan edukasi dan pembelajaran.</p>
        </div>
      </div>
    </footer>
  )
}
