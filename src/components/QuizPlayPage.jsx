import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, LockKeyhole, Play, Trophy, X } from 'lucide-react'
import { quizLevels } from '../data/levelQuizData.js'
import { badge, btnPrimary, btnSecondary, card } from '../utils/ui.js'
import { percent, shuffle } from '../utils/helpers.js'
import { isLevelUnlocked, LEVEL_COUNT, PASSING_SCORE, readQuizProgress, saveQuizResult } from '../utils/quizProgress.js'
import OptionList from './OptionList.jsx'
import PixelLogo from './PixelLogo.jsx'

function createSession(quizLevel) {
  return shuffle(quizLevel.questions).map((question) => ({
    ...question,
    shuffled: shuffle(question.options),
  }))
}

export default function QuizPlayPage({ levelNumber }) {
  const quizLevel = quizLevels.find((level) => level.level === levelNumber)
  const [initial] = useState(readQuizProgress)
  const [progress, setProgress] = useState(initial.progress)
  const initiallyUnlocked = quizLevel && isLevelUnlocked(levelNumber, initial.progress.passed)
  const [phase, setPhase] = useState(initiallyUnlocked ? 'play' : 'locked')
  const [session, setSession] = useState(() => (initiallyUnlocked ? createSession(quizLevel) : []))
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [correct, setCorrect] = useState(0)
  const [storageMessage, setStorageMessage] = useState(initial.error)
  const panelRef = useRef(null)
  const focusRef = useRef(null)
  const nextRef = useRef(null)

  const question = session[index]
  const answered = selected !== null
  const isLast = index === session.length - 1
  const score = percent(correct, session.length)
  const passed = score >= PASSING_SCORE

  const restart = () => {
    setSession(createSession(quizLevel))
    setIndex(0)
    setSelected(null)
    setCorrect(0)
    setPhase('play')
  }

  const finish = () => {
    const saved = saveQuizResult(progress, levelNumber, score)
    setProgress(saved.progress)
    setStorageMessage(saved.error)
    setPhase('result')
  }

  const choose = (option) => {
    if (answered) return
    setSelected(option)
    if (option === question.answer) setCorrect((value) => value + 1)
  }

  const next = () => {
    if (!isLast) {
      setIndex((value) => value + 1)
      setSelected(null)
      return
    }
    finish()
  }

  useEffect(() => {
    panelRef.current?.scrollIntoView({ block: 'start' })
    focusRef.current?.focus({ preventScroll: true })
  }, [phase, index])

  useEffect(() => {
    if (answered) nextRef.current?.focus({ preventScroll: true })
  }, [answered])

  return (
    <div className="min-h-screen bg-[#FFF8E7] text-[#1B1033]">
      <header className="sticky top-0 z-50 border-b-4 border-[#1B1033] bg-[#FFF8E7]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="/#kuis" className="flex items-center gap-3" aria-label="Kembali ke daftar level kuis">
            <PixelLogo />
            <span className="font-pixel text-[10px] leading-relaxed sm:text-xs">
              ALFAMART <span className="text-[#E3262E]">SIMULATOR</span>
            </span>
          </a>
          <a href="/#kuis" className={`${btnSecondary} !px-3 !py-2 text-[10px]`}>
            <ArrowLeft size={16} aria-hidden="true" /> Daftar Level
          </a>
        </div>
      </header>

      <main ref={panelRef} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:py-14">
        {storageMessage && (
          <p role="status" className="mb-6 border-2 border-[#1B1033] bg-[#FFF3C4] p-3 text-sm">
            {storageMessage}
          </p>
        )}

        {!quizLevel || phase === 'locked' ? (
          <div className={`${card} mx-auto max-w-2xl p-6 text-center`}>
            <LockKeyhole size={48} className="mx-auto" aria-hidden="true" />
            <h1 ref={focusRef} tabIndex={-1} className="mt-4 font-pixel text-base leading-relaxed sm:text-xl">
              {!quizLevel ? 'Level tidak ditemukan' : 'Level terkunci'}
            </h1>
            <p className="mt-4 leading-relaxed">
              {!quizLevel
                ? 'Level kuis yang kamu cari tidak tersedia.'
                : `Selesaikan Level ${levelNumber - 1} dengan nilai minimal ${PASSING_SCORE}% terlebih dahulu.`}
            </p>
            <a href="/#kuis" className={`${btnPrimary} mt-6`}>
              <ArrowLeft size={18} aria-hidden="true" /> Kembali ke daftar level
            </a>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className={`${badge} bg-white`}>KASIR LEVEL {levelNumber}</span>
                <h1
                  ref={phase === 'play' ? undefined : focusRef}
                  tabIndex={-1}
                  className="mt-4 font-pixel text-lg leading-relaxed sm:text-2xl"
                >
                  {phase === 'result' ? 'Hasil Kuis' : quizLevel.title}
                </h1>
              </div>
            </div>

            {phase === 'play' && question && (
              <div className={`${card} mx-auto max-w-3xl`}>
                <div className="border-b-4 border-[#1B1033] bg-[#1B1033] px-4 py-3 text-white">
                  <div className="flex justify-between gap-3 font-black">
                    <span>
                      Soal {index + 1} dari {session.length}
                    </span>
                    <span>{quizLevel.title}</span>
                  </div>
                  <div
                    className="mt-2 h-3 border-2 border-white"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={session.length}
                    aria-valuenow={index + (answered ? 1 : 0)}
                    aria-label="Progres kuis"
                  >
                    <div
                      className="h-full bg-[#D6FF00]"
                      style={{ width: `${((index + (answered ? 1 : 0)) / session.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 sm:p-6">
                  <p ref={focusRef} tabIndex={-1} className="mb-5 text-lg font-bold leading-relaxed">
                    {question.question}
                  </p>
                  <OptionList
                    key={question.id}
                    options={question.shuffled}
                    selected={selected}
                    correct={question.answer}
                    locked={answered}
                    onSelect={choose}
                  />
                  <div aria-live="polite">
                    {answered && (
                      <div
                        className={`mt-4 border-2 border-[#1B1033] p-3 ${
                          selected === question.answer ? 'bg-green-100' : 'bg-red-100'
                        }`}
                      >
                        <p className="flex items-center gap-2 font-black">
                          {selected === question.answer ? <Check size={18} /> : <X size={18} />}
                          {selected === question.answer ? 'Benar!' : 'Belum tepat.'}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed">{question.explanation}</p>
                      </div>
                    )}
                  </div>
                  {answered && (
                    <button ref={nextRef} type="button" onClick={next} className={`${btnPrimary} mt-5 w-full`}>
                      {isLast ? 'Lihat Nilai' : 'Soal Berikutnya'} <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  )}
                  <a href="/#kuis" className="mt-4 inline-flex items-center gap-2 text-sm font-bold underline">
                    <ArrowLeft size={16} aria-hidden="true" /> Keluar dari kuis
                  </a>
                </div>
              </div>
            )}

            {phase === 'result' && (
              <div className={`${card} mx-auto max-w-3xl p-6 text-center`}>
                <Trophy size={56} className="mx-auto text-[#1F4FBF]" aria-hidden="true" />
                <h2 className="mt-3 text-2xl font-black">{passed ? 'Level Lulus!' : 'Belum Lulus'}</h2>
                <p className="mt-1">
                  {quizLevel.title} · Level {levelNumber}
                </p>
                <dl className="mt-6 grid gap-4 sm:grid-cols-3">
                  {[
                    ['Jawaban Benar', `${correct}/${session.length}`],
                    ['Nilai', `${score}%`],
                    ['KKM', `${PASSING_SCORE}%`],
                  ].map(([label, value]) => (
                    <div key={label} className="border-2 border-[#1B1033] p-4 shadow-[4px_4px_0px_#1B1033]">
                      <dt className="text-xs font-bold uppercase">{label}</dt>
                      <dd className="mt-1 text-2xl font-black text-[#1F4FBF]">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className={`mt-5 border-2 border-[#1B1033] p-3 font-bold ${passed ? 'bg-[#D6FF00]' : 'bg-[#FFF3C4]'}`}>
                  {passed
                    ? levelNumber === LEVEL_COUNT
                      ? 'Hebat! Kamu sudah menyelesaikan seluruh level.'
                      : `Nilai terbaik ${progress.best[levelNumber]}%. Level ${levelNumber + 1} sekarang terbuka.`
                    : `Nilai belum mencapai KKM ${PASSING_SCORE}%. Ulangi level ini untuk mencoba lagi.`}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  {!passed && (
                    <button type="button" onClick={restart} className={btnPrimary}>
                      <Play size={18} aria-hidden="true" /> Ulangi Kuis
                    </button>
                  )}
                  {passed && levelNumber < LEVEL_COUNT && (
                    <a href={`/kuis/level/${levelNumber + 1}`} className={btnPrimary}>
                      Lanjut Level {levelNumber + 1} <ArrowRight size={18} aria-hidden="true" />
                    </a>
                  )}
                  <a href="/#kuis" className={btnSecondary}>
                    <ArrowLeft size={18} aria-hidden="true" /> Daftar Level
                  </a>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
