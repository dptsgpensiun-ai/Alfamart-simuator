// Ikon toko pixel sederhana (gambar buatan sendiri, bukan logo resmi).
export default function PixelLogo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="0" y="2" width="12" height="3" fill="#E3262E" />
      <rect x="0" y="5" width="12" height="1" fill="#FFC72C" />
      <rect x="0" y="6" width="12" height="1" fill="#1F4FBF" />
      <rect x="1" y="7" width="10" height="5" fill="#FFF8E7" />
      <rect x="2" y="8" width="3" height="4" fill="#FFC72C" />
      <rect x="7" y="8" width="3" height="4" fill="#1F4FBF" />
      <rect x="0" y="2" width="12" height="1" fill="#1B1033" />
    </svg>
  )
}
