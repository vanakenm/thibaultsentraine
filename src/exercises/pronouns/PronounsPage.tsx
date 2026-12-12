import { ExercisePage, Mark, type FieldProps, type QuestionState } from '../ExercisePage'
import { createQuestions, isCorrect, type Question } from './pronouns'

export function PronounsPage() {
  return (
    <ExercisePage<Question>
      id="pronouns"
      title="Les pronoms"
      instruction="Complète avec je, tu, il, elle, nous, vous, ils ou elles."
      createQuestions={createQuestions}
      isCorrect={isCorrect}
      cleanAnswer={(typed) => typed.slice(0, 8)}
      renderQuestion={(question, field, state) => (
        <Sentence
          key={`${question.subject} ${question.rest}`}
          question={question}
          field={field}
          state={state}
        />
      )}
    >
      {(questions) => <ol className="sentences">{questions}</ol>}
    </ExercisePage>
  )
}

interface SentenceProps {
  question: Question
  field: FieldProps
  state: QuestionState
}

function Sentence({ question, field, state }: SentenceProps) {
  const { subject, rest, pronoun } = question
  // "Moi, je mange": the subject stays, so there is no sentence to rewrite.
  const keepsSubject = pronoun === 'je' || pronoun === 'tu'

  return (
    <li className={`sentence ${state}`}>
      <Mark state={state} />
      {!keepsSubject && (
        <p>
          <span className="subject">{subject}</span> {rest}
        </p>
      )}
      <p>
        {keepsSubject && `${subject} `}
        <span className="answer word">
          <input
            aria-label={`Pronom pour : ${subject} ${keepsSubject ? '… ' : ''}${rest}`}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
            {...field}
          />
        </span>{' '}
        {state === 'wrong' && (
          <>
            <span className="correction">
              <span className="sr-only">Réponse : </span>
              {pronoun}
            </span>{' '}
          </>
        )}
        {rest}
      </p>
    </li>
  )
}
