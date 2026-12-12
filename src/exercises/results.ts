import { load, save } from '../storage'

export interface Result<Q = unknown> {
  /** ISO date */
  date: string
  score: number
  questions: Q[]
}

const key = (exerciseId: string) => `${exerciseId}:history`

export function loadResults<Q>(exerciseId: string): Result<Q>[] {
  return load<Result<Q>[]>(key(exerciseId)) ?? []
}

export function saveResults<Q>(exerciseId: string, results: Result<Q>[]) {
  save(key(exerciseId), results)
}

/** Correct answers out of all questions, over every checked series. */
export function getTotals(results: Result[]) {
  return {
    correct: results.reduce((sum, r) => sum + r.score, 0),
    total: results.reduce((sum, r) => sum + r.questions.length, 0),
  }
}
