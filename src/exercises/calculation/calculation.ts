import { shuffle } from '../../shuffle'

export const TABLES = [2, 5, 10]
/** Starts at 1: multiplying and dividing 0 hasn't been seen at school yet. */
export const MIN_FACTOR = 1
export const MAX_FACTOR = 10
export const QUESTIONS_PER_SERIES = 10

export interface Operation {
  /** Prefix of the storage keys: changing it loses the saved results. */
  id: string
  title: string
  symbol: string
  /** How the symbol is read aloud */
  spoken: string
  /** Number of digits in the longest answer */
  answerLength: number
  left: (q: Question) => number
  right: (q: Question) => number
  result: (q: Question) => number
}

export const multiplication: Operation = {
  id: 'multiplication',
  title: 'Multiplier par 2, 5 et 10',
  symbol: '×',
  spoken: 'fois',
  answerLength: 3,
  left: (q) => q.table,
  right: (q) => q.factor,
  result: (q) => q.table * q.factor,
}

export const division: Operation = {
  id: 'division',
  title: 'Diviser par 2, 5 et 10',
  symbol: ':',
  spoken: 'divisé par',
  answerLength: 2,
  left: (q) => q.table * q.factor,
  right: (q) => q.table,
  result: (q) => q.factor,
}

/** A fact from the tables; the operation decides which number is asked. */
export interface Question {
  table: number
  factor: number
  /** What was typed: digits only, or empty when not answered. */
  answer: string
}

/** Picks distinct calculations at random, so a series never repeats itself. */
export function createQuestions(): Question[] {
  const all = TABLES.flatMap((table) =>
    Array.from({ length: MAX_FACTOR - MIN_FACTOR + 1 }, (_, i) => ({
      table,
      factor: MIN_FACTOR + i,
      answer: '',
    })),
  )
  return shuffle(all).slice(0, QUESTIONS_PER_SERIES)
}

export function isCorrect(operation: Operation, question: Question) {
  return question.answer !== '' && Number(question.answer) === operation.result(question)
}
