// Mengacak urutan array (Fisher-Yates) tanpa mengubah array asli.
export function shuffle(items) {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export const percent = (part, total) => (total === 0 ? 0 : Math.round((part / total) * 100))
