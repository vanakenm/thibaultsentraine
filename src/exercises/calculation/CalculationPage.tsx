import type { CSSProperties } from 'react'
import { ExercisePage, Mark, type FieldProps, type QuestionState } from '../ExercisePage'
import { createQuestions, isCorrect, type Operation, type Question } from './calculation'

export function CalculationPage({ operation }: { operation: Operation }) {
  return (
    <ExercisePage<Question>
      id={operation.id}
      title={operation.title}
      createQuestions={createQuestions}
      isCorrect={(question) => isCorrect(operation, question)}
      cleanAnswer={(typed) => typed.replace(/\D/g, '').slice(0, operation.answerLength)}
      renderQuestion={(question, field, state) => (
        <Calculation
          key={`${question.table}x${question.factor}`}
          operation={operation}
          question={question}
          field={field}
          state={state}
        />
      )}
    >
      {(questions) => (
        <ol
          className="calculations"
          style={{ '--answer-length': operation.answerLength } as CSSProperties}
        >
          {questions}
        </ol>
      )}
    </ExercisePage>
  )
}

interface CalculationProps {
  operation: Operation
  question: Question
  field: FieldProps
  state: QuestionState
}

function Calculation({ operation, question, field, state }: CalculationProps) {
  const left = operation.left(question)
  const right = operation.right(question)
  const result = operation.result(question)

  return (
    <li className={`calculation ${state}`}>
      <Mark state={state} />
      <label>
        <span className="cells terms" aria-hidden="true">
          <Digits value={left} />
          <span>{operation.symbol}</span>
          <Digits value={right} />
          <span>=</span>
        </span>
        <span className="answer digits">
          <input
            aria-label={`${left} ${operation.spoken} ${right}`}
            inputMode="numeric"
            enterKeyHint="next"
            {...field}
          />
        </span>
      </label>
      {state === 'wrong' && (
        <span className="correction cells">
          <span className="sr-only">Réponse : {result}</span>
          <Digits value={result} />
        </span>
      )}
    </li>
  )
}

/** One digit per square, like in an exercise book. */
function Digits({ value }: { value: number }) {
  return [...String(value)].map((digit, i) => (
    <span key={i} aria-hidden="true">
      {digit}
    </span>
  ))
}
