import type { VTextField } from "vuetify/components";
import type { Common } from "../common";
export type SpanishPreposition = {
  english: string,
  spanish: string,
}
export type SpanishPrepositionData = Common & SpanishPreposition;
export type TestSpanishPreposition = SpanishPrepositionData & {
  testSpanish?: string,
  testSpanishField?: VTextField,
}

const spanishPrepositions: SpanishPreposition[] = [
  {
    english: 'after',
    spanish: 'después'
  },
  {
    english: 'close to, near',
    spanish: 'cerca'
  }
]

export default spanishPrepositions;
