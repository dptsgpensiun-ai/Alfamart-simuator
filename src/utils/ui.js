// Kelas gaya pixel-art retro: sudut kotak, border tebal, bayangan keras tanpa blur.
export const card = 'border-4 border-[#1B1033] bg-[#FFF8E7] shadow-[6px_6px_0px_#1B1033]'

// Efek tekan. Tambahkan ketebalan border dan ukuran shadow di tempat pemakaian.
export const pressable =
  'border-[#1B1033] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none'

const btnBase = `${pressable} inline-flex items-center justify-center gap-2 border-4 px-5 py-3 font-pixel text-xs leading-relaxed shadow-[4px_4px_0px_#1B1033]`

export const btnPrimary = `${btnBase} bg-[#E3262E] text-white hover:bg-[#c81f26]`
export const btnSecondary = `${btnBase} bg-[#FFC72C] text-[#1B1033] hover:bg-[#ffd75e]`

export const badge =
  'inline-block border-4 border-[#1B1033] px-3 py-1 font-pixel text-[10px] uppercase leading-relaxed'
