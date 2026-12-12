import { shuffle } from '../../shuffle'

export const QUESTIONS_PER_SERIES = 10

export const PRONOUNS = ['je', 'tu', 'il', 'elle', 'nous', 'vous', 'ils', 'elles'] as const
export type Pronoun = (typeof PRONOUNS)[number]

interface Sentence {
  /** "Moi," and "Toi," stay in front of the pronoun; other subjects are replaced by it. */
  subject: string
  rest: string
  pronoun: Pronoun
}

export interface Question extends Sentence {
  /** What was typed, or empty when not answered. */
  answer: string
}

// With "je", only verbs starting with a consonant: "j'" is not asked.
const SENTENCES: Record<Pronoun, [subject: string, rest: string][]> = {
  je: [
    ['Moi,', 'mange une pomme.'],
    ['Moi,', 'suis en classe.'],
    ['Moi,', 'joue dans le jardin.'],
    ['Moi,', 'lis un livre.'],
  ],
  tu: [
    ['Toi,', 'cours très vite.'],
    ['Toi,', 'as un petit chat.'],
    ['Toi,', 'chantes bien.'],
    ['Toi,', 'vas à la piscine.'],
  ],
  il: [
    ['Paul', 'dessine une maison.'],
    ['Le chien', 'dort dans son panier.'],
    ['Mon frère', 'range sa chambre.'],
    ['Le train', 'arrive à la gare.'],
  ],
  elle: [
    ['Sarah', 'fait du vélo.'],
    ['La maîtresse', 'raconte une histoire.'],
    ['Ma sœur', 'mange une glace.'],
    ['La voiture', 'roule trop vite.'],
  ],
  nous: [
    ['Paul et moi', "allons à l'école."],
    ['Maman et moi', 'préparons un gâteau.'],
    ['Mes amis et moi', 'jouons au ballon.'],
    ['Ma sœur et moi', 'regardons un film.'],
  ],
  vous: [
    ['Léa et toi', 'êtes en retard.'],
    ['Ton frère et toi', 'prenez le bus.'],
    ['Tes amis et toi', 'construisez une cabane.'],
    ['Papa et toi', 'lavez la voiture.'],
  ],
  ils: [
    ['Bob et Sarah', 'jouent.'],
    ['Les oiseaux', 'chantent dans les arbres.'],
    ['Mes parents', 'boivent un café.'],
    ['Hugo et Louis', 'nagent dans la mer.'],
    ['Le chat et la souris', 'courent.'],
  ],
  elles: [
    ['Sarah et Julie', 'dansent.'],
    ['Les filles', 'sautent à la corde.'],
    ['Les vaches', "mangent de l'herbe."],
    ['Ma mère et ma tante', 'discutent.'],
    ['Les fleurs', 'poussent au printemps.'],
  ],
}

/** Every pronoun comes up at least once; the other sentences are random. */
export function createQuestions(): Question[] {
  const byPronoun = PRONOUNS.map((pronoun) =>
    shuffle(SENTENCES[pronoun]).map(([subject, rest]) => ({ subject, rest, pronoun, answer: '' })),
  )
  const oneOfEach = byPronoun.map((questions) => questions[0])
  const others = shuffle(byPronoun.flatMap((questions) => questions.slice(1)))
  return shuffle([...oneOfEach, ...others.slice(0, QUESTIONS_PER_SERIES - oneOfEach.length)])
}

export function isCorrect({ answer, pronoun }: Question) {
  return answer.trim().toLowerCase() === pronoun
}
