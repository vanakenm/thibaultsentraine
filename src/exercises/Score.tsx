/** A score written by hand, as a fraction. */
export function Score({ correct, total }: { correct: number; total: number }) {
  return (
    <span className="fraction">
      <span aria-hidden="true">{correct}</span>
      <span aria-hidden="true">{total}</span>
      <span className="sr-only">
        {correct} {correct > 1 ? 'réponses justes' : 'réponse juste'} sur {total}
      </span>
    </span>
  )
}
