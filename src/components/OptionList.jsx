import { pressable } from '../utils/ui.js'

// Daftar pilihan jawaban. Setelah terkunci, jawaban benar dan salah diberi warna serta label.
export default function OptionList({ options, selected, correct, locked, onSelect }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {options.map((option, index) => {
        let style = 'bg-[#FFF8E7] enabled:hover:bg-[#FFE9A0]'
        let note = null
        if (locked && option === correct) {
          style = 'bg-green-300'
          note = '✓'
        } else if (locked && option === selected) {
          style = 'bg-red-300'
          note = '✗'
        }
        return (
          <button
            key={option}
            type="button"
            disabled={locked}
            onClick={() => onSelect(option)}
            className={`${pressable} flex items-center gap-3 border-2 p-3 text-left font-bold shadow-[4px_4px_0px_#1B1033] ${style}`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[#1B1033] bg-[#FFF8E7] text-sm">
              {note ?? 'ABCD'[index]}
            </span>
            {option}
          </button>
        )
      })}
    </div>
  )
}
