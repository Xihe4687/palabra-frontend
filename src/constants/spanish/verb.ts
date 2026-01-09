import type { VTextField } from "vuetify/components";
import type { Common } from "../common";

export type SpanishVerb = {
  english: string,
  infinity: string,
  past1?: string,
  past3?: string,
  past1s?: string,
  past3s?: string,
  ing?: string,
  have?: string,
  present1?: string,
  present3?: string,
  present1s?: string,
  present3s?: string,
}
export type TestVerbFields = {
  testInfinity?: string,
  testPast1?: string,
  testPast3?: string,
  testPast1s?: string,
  testPast3s?: string,
  testIng?: string,
  testHave?: string,
  testPresent1?: string,
  testPresent3?: string,
  testPresent1s?: string,
  testPresent3s?: string
}
export type TestSpanishVerb = Common & SpanishVerb & TestVerbFields & {
  testSpanishField?: VTextField,
}
type testVerbRecord = Record<keyof TestVerbFields, keyof SpanishVerb>;
export const testAnsPairs: testVerbRecord = {
  testInfinity: 'infinity',
  testHave: 'have',
  testIng: 'ing',
  testPast1: 'past1',
  testPast1s: 'past1s',
  testPast3: 'past3',
  testPast3s: 'past3s',
  testPresent1: 'present1',
  testPresent1s: 'present1s',
  testPresent3: 'present3',
  testPresent3s: 'present3s',
}

