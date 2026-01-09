import type { VTextField } from "vuetify/components";
import type { Common } from "../common"
export type SpanishAdverb = {
  english: string,
  spanish: string
}
export type SpanishAdverbData = Common & SpanishAdverb;
export type TestSpanishAdverb = SpanishAdverbData & {
  testSpanish?: string,
  testSpanishField?: VTextField
}
