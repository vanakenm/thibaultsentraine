import { useSyncExternalStore, type ReactNode } from 'react'
import { CalculationPage } from './exercises/calculation/CalculationPage'
import { division, multiplication } from './exercises/calculation/calculation'
import { getTotals, loadResults } from './exercises/results'
import { PronounsPage } from './exercises/pronouns/PronounsPage'

// Keys keep each exercise's state separate when going from one to another.
const exercises: { id: string; hash: string; link: string; page: ReactNode }[] = [
  {
    id: multiplication.id,
    hash: '#/multiplications',
    link: 'Je multiplie par 2, 5 et 10',
    page: <CalculationPage key="multiplication" operation={multiplication} />,
  },
  {
    id: division.id,
    hash: '#/divisions',
    link: 'Je divise par 2, 5 et 10',
    page: <CalculationPage key="division" operation={division} />,
  },
  {
    id: 'pronouns',
    hash: '#/pronoms',
    link: 'Je trouve le bon pronom',
    page: <PronounsPage key="pronouns" />,
  },
]

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const current = exercises.find((e) => e.hash === hash)

  if (current) return current.page

  return (
    <main className="home">
      <h1>Thibault s'entraine</h1>
      <nav aria-label="Exercices">
        <ul>
          {exercises.map((e) => (
            <li key={e.id}>
              <a href={e.hash}>{e.link}</a>
              <Totals exerciseId={e.id} />
            </li>
          ))}
        </ul>
      </nav>
      <aside className="notice" aria-labelledby="notice-title">
        <h2 id="notice-title">Avis aux parents</h2>
        <p>Aucune donnée ne sort de votre ordinateur ou tablette - tout fonctionne localement</p>
        <p className="signature">Martin (papa de Thibault)</p>
      </aside>
    </main>
  )
}

function Totals({ exerciseId }: { exerciseId: string }) {
  const { correct, total } = getTotals(loadResults(exerciseId))
  if (total === 0) return null
  return (
    <span className="totals">
      <span aria-hidden="true">
        {correct}/{total}
      </span>
      <span className="sr-only">
        {correct} réponses justes sur {total}
      </span>
    </span>
  )
}
