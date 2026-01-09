import type { VTextField } from "vuetify/components";

export type SpanishNoun = {
  id: number,
  english: string,
  gender?: 'el' | 'la',
  spanish: string,
  plural?: string,
  irregular?: string,
  wrongTimes: number,
}

export type TestSpanishNoun = SpanishNoun & {
  testGender?: 'el' | 'la',
  testSpanish?: string,
  testSpanishField?: VTextField,
  testPlural?: string,
  testIrregular?: string,
}

