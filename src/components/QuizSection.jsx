import { useState } from 'react'
import { Check, LockKeyhole, Play } from 'lucide-react'
import { quizLevels } from '../data/levelQuizData.js'
import { badge, btnPrimary } from '../utils/ui.js'
import { isLevelUnlocked, LEVEL_COUNT, PASSING_SCORE, readQuizProgress } from '../utils/quizProgress.js'

const symbolColors = ['text-[#35A852]', 'text-[#E3262E]', 'text-[#1F4FBF]', 'text-[#1F4FBF]']

export default function QuizSection() {
  const [saved] = useState(readQuizProgress)
  const { passed, best } = saved.progress

  return (
    <section id="kuis" className="scroll-mt-20 border-b-2 border-[#1B1033] bg-[#F1EDE2]">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="text-center">
          <span className="mx-auto block w-fit border-4 border-[#1B1033] bg-[#E3262E] px-6 py-2 font-pixel text-xs leading-relaxed text-[#FFC72C] shadow-[4px_4px_0px_#1B1033] sm:text-sm">
            Fitur Pendamping
          </span>
          <h2 className="mt-4 font-pixel text-xl leading-relaxed text-[#C92B32] sm:text-2xl">KUIS NUMERASI</h2>
          <p className="mx-auto mt-3 max-w-3xl leading-relaxed">
            Pilih level kasir dan selesaikan 10 soal. Raih minimal <b>{PASSING_SCORE}% (8 jawaban benar)</b> untuk
            membuka level berikutnya.
          </p>
        </div>

        {saved.error && (
          <p role="status" className="mt-4 border-2 border-[#1B1033] bg-[#FFF3C4] p-3 text-sm">
            {saved.error}
          </p>
        )}

        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {quizLevels.map((quizLevel, index) => {
            const unlocked = isLevelUnlocked(quizLevel.level, passed)
            const isPassed = passed.includes(quizLevel.level)

            return (
              <article
                key={quizLevel.level}
                className={`flex min-h-[380px] flex-col border-4 border-[#1B1033] p-5 shadow-[6px_6px_0px_#1B1033] ${
                  unlocked ? 'bg-[#FFF8E7]' : 'bg-[#E9E5DC]'
                }`}
              >
                <h3 className="text-xl font-black">{quizLevel.title}</h3>
                <span className={`${badge} mt-2 w-fit bg-white`}>KASIR LEVEL {quizLevel.level}</span>

                <div className="relative mx-auto my-3 flex h-32 w-full max-w-48 items-center justify-center" aria-hidden="true">
                  <span className="absolute bottom-5 left-5 h-5 w-8 border-2 border-[#1B1033] bg-[#FFC72C] shadow-[2px_2px_0px_#1B1033]" />
                  <span className="absolute right-6 top-4 h-5 w-9 border-2 border-[#1B1033] bg-[#5A9E58] shadow-[2px_2px_0px_#1B1033]" />
                  <span className={`font-pixel text-6xl leading-none [text-shadow:3px_3px_0_#1B1033] ${symbolColors[index]}`}>
                    {quizLevel.symbol}
                  </span>
                </div>

                <p className="min-h-[4.5rem] text-sm leading-relaxed">{quizLevel.description}</p>
                <p className="mt-4 text-xs font-bold">
                  {quizLevel.questions.length} soal per sesi · {quizLevel.difficulty}
                </p>
                {best[quizLevel.level] !== undefined && (
                  <p className="mt-1 text-xs font-bold">Nilai terbaik: {best[quizLevel.level]}%</p>
                )}
                {!unlocked && (
                  <p className="mt-2 mb-4 flex items-center gap-2 text-xs font-bold">
                    <LockKeyhole size={15} aria-hidden="true" /> Lulus level {quizLevel.level - 1} dengan nilai {PASSING_SCORE}%
                  </p>
                )}

                {unlocked ? (
                  <a href={`/kuis/level/${quizLevel.level}`} className={`${btnPrimary} mt-auto w-full`}>
                    {isPassed ? <Check size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                    {isPassed ? 'Ulangi Kuis' : 'Mulai Kuis'}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="mt-auto inline-flex w-full cursor-not-allowed items-center justify-center gap-2 border-4 border-[#1B1033] bg-[#9A96A0] px-5 py-3 font-pixel text-xs leading-relaxed text-white shadow-[4px_4px_0px_#1B1033]"
                  >
                    <LockKeyhole size={18} aria-hidden="true" /> Terkunci
                  </button>
                )}
              </article>
            )
          })}
        </div>

        <p className="mt-6 text-sm font-bold">
          Progres level: {passed.length}/{LEVEL_COUNT} selesai
        </p>
      </div>
    </section>
  )
}
