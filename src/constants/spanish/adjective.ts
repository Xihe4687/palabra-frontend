import type { VTextField } from "vuetify/components";

export type SpanishAdjective = {
  id: number,
  english: string,
  spanish: string,
  masculine?: string,
  feminine?: string,
  masculinePlural?: string,
  femininePlural?: string,
  irregular?: string,
  wrongTimes: number,
}

export type TestSpanishAdjective = SpanishAdjective & {
  testSpanish?: string,
  testSpanishField?: VTextField,
  testMasculine?: string,
  testFeminine?: string,
  testMasculinePlural?: string,
  testFemininePlural?: string,
  testIrregular?: string,
}
