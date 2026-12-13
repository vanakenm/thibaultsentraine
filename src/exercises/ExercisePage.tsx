import {
  useEffect,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { load, save } from '../storage'
import { loadResults, saveResults } from './results'
import { Score } from './Score'

const RESULTS_SHOWN = 5

const dateFormat = new Intl.DateTimeFormat('fr-BE', {
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
})

interface Series<Q> {
  questions: Q[]
  checked: boolean
}

export type QuestionState = 'open' | 'correct' | 'wrong'

/** To spread on the question's input. */
export interface FieldProps {
  value: string
  readOnly: boolean
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void
}

interface ExercisePageProps<Q> {
  /** Prefix of the storage keys: changing it loses the saved results. */
  id: string
  title: string
  instruction?: string
  createQuestions: () => Q[]
  isCorrect: (question: Q) => boolean
  /** Removes what can't be part of an answer while typing. */
  cleanAnswer: (typed: string) => string
  /** Must render exactly one input, and a key. */
  renderQuestion: (question: Q, field: FieldProps, state: QuestionState) => ReactNode
  children: (questions: ReactNode) => ReactNode
}

/** Everything exercises share: answering, checking, score, saving, history. */
export function ExercisePage<Q extends { answer: string }>({
  id,
  title,
  instruction,
  createQuestions,
  isCorrect,
  cleanAnswer,
  renderQuestion,
  children,
}: ExercisePageProps<Q>) {
  const seriesKey = `${id}:series`
  const createSeries = (): Series<Q> => ({ questions: createQuestions(), checked: false })

  const [series, setSeries] = useState(() => load<Series<Q>>(seriesKey) ?? createSeries())
  const [history, setHistory] = useState(() => loadResults<Q>(id))

  useEffect(() => save(seriesKey, series), [seriesKey, series])
  useEffect(() => saveResults(id, history), [id, history])

  const { questions, checked } = series
  const score = questions.filter(isCorrect).length

  function setAnswer(index: number, typed: string) {
    const answer = cleanAnswer(typed)
    setSeries((s) => ({
      ...s,
      questions: s.questions.map((q, i) => (i === index ? { ...q, answer } : q)),
    }))
  }

  // Enter goes to the next question instead of checking too early.
  function handleEnter(event: KeyboardEvent<HTMLInputElement>, index: number) {
    if (event.key !== 'Enter') return
    event.preventDefault()
    // After the last input comes the check button.
    const next = event.currentTarget.form?.elements[index + 1] as HTMLElement | undefined
    next?.focus()
  }

  function check() {
    if (checked) return
    setSeries({ ...series, checked: true })
    setHistory([{ date: new Date().toISOString(), score, questions }, ...history])
  }

  return (
    <main className="exercise">
      <a className="back" href="#/">
        Retour à l'accueil
      </a>
      <h1>{title}</h1>
      {instruction && <p className="instruction">{instruction}</p>}

      <form
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault()
          check()
        }}
      >
        {children(
          questions.map((question, i) =>
            renderQuestion(
              question,
              {
                value: question.answer,
                readOnly: checked,
                onChange: (e) => setAnswer(i, e.target.value),
                onKeyDown: (e) => handleEnter(e, i),
              },
              !checked ? 'open' : isCorrect(question) ? 'correct' : 'wrong',
            ),
          ),
        )}

        <div className="actions">
          {checked ? (
            <button
              key="new"
              type="button"
              className="button"
              onClick={() => setSeries(createSeries())}
            >
              Nouvelle série
            </button>
          ) : (
            <button key="check" type="submit" className="button">
              Vérifier
            </button>
          )}
          <p className="score" role="status">
            {checked && <Score correct={score} total={questions.length} />}
          </p>
        </div>
      </form>

      {history.length > 0 && (
        <section className="history">
          <h2>Derniers résultats</h2>
          <ul>
            {history.slice(0, RESULTS_SHOWN).map((result) => (
              <li key={result.date}>
                <strong>
                  {result.score} sur {result.questions.length}
                </strong>{' '}
                le {dateFormat.format(new Date(result.date))}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  )
}

/** The teacher's mark, in the margin. */
export function Mark({ state }: { state: QuestionState }) {
  if (state === 'open') return null
  return (
    <span className="mark" role="img" aria-label={state === 'correct' ? 'Juste' : 'Faux'}>
      {state === 'correct' ? '✓' : '✗'}
    </span>
  )
}
