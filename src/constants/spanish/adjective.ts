export type SpanishAdjective = {
  english: string,
  spanish: string,
  masculine?: string,
  feminine?: string,
  masculinePlural?: string,
  femininePlural?: string,
  irregular?: string,
}

const spanishAdjectives: SpanishAdjective[] = [
  {
    english: 'red',
    spanish: 'rojo'
  },
  {
    english: 'charming',
    spanish: 'simpático'
  },
  {
    english: 'long',
    spanish: 'largo'
  },
  {
    english: 'lazy',
    spanish: 'perezoso'
  },
  {
    english: 'hot',
    spanish: 'caliente'
  },
  {
    english: 'funny',
    spanish: 'chistoso'
  },
  {
    english: 'crazy',
    spanish: 'cosa'
  },
  {
    english: 'blond',
    spanish: 'rubio'
  },
  {
    english: 'brunette',
    spanish: 'moreno'
  },
]

export default spanishAdjectives;
