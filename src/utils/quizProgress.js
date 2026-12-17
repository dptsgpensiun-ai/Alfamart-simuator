export const PASSING_SCORE = 75
export const LEVEL_COUNT = 4

const STORAGE_KEY = 'alfamart-simulator-kasir-progress'

function emptyProgress() {
  return { passed: [], best: {} }
}

export function readQuizProgress() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return { progress: emptyProgress(), error: null }

    const parsed = JSON.parse(stored)
    const savedLevels = Array.isArray(parsed.passed) ? parsed.passed : []
    const validLevels = new Set(
      savedLevels.filter((level) => Number.isInteger(level) && level >= 1 && level <= LEVEL_COUNT),
    )
    const passed = []
    for (let level = 1; level <= LEVEL_COUNT; level += 1) {
      if (!validLevels.has(level)) break
      passed.push(level)
    }

    const best = {}
    if (parsed.best && typeof parsed.best === 'object') {
      for (const [level, score] of Object.entries(parsed.best)) {
        const levelNumber = Number(level)
        if (
          Number.isInteger(levelNumber) &&
          levelNumber >= 1 &&
          levelNumber <= LEVEL_COUNT &&
          Number.isFinite(score) &&
          score >= 0 &&
          score <= 100
        ) {
          best[levelNumber] = score
        }
      }
    }

    return { progress: { passed, best }, error: null }
  } catch (error) {
    console.error('Gagal membaca progres kuis dari penyimpanan browser.', error)
    return {
      progress: emptyProgress(),
      error: 'Progres kuis tidak dapat dibaca. Kamu tetap bisa bermain, tetapi progres lama mungkin tidak muncul.',
    }
  }
}

export function isLevelUnlocked(level, passedLevels) {
  return level === 1 || passedLevels.includes(level - 1)
}

export function saveQuizResult(progress, level, score) {
  const passed = score >= PASSING_SCORE ? [...new Set([...progress.passed, level])].sort((a, b) => a - b) : progress.passed
  const nextProgress = {
    passed,
    best: { ...progress.best, [level]: Math.max(progress.best[level] ?? 0, score) },
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProgress))
    return { progress: nextProgress, error: null }
  } catch (error) {
    console.error('Gagal menyimpan progres kuis ke penyimpanan browser.', error)
    return {
      progress: nextProgress,
      error: 'Hasil tersimpan selama halaman terbuka, tetapi tidak dapat disimpan ke browser.',
    }
  }
}
