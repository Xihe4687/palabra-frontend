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
  present3s?: string
}

const spanishVerbs: SpanishVerb[] = [
  {
    english: 'to think',
    infinity: 'pensar',
    present1: 'pienso',
    present3: 'piensa',
    present1s: 'pensamos',
    present3s: 'piensan',
  },
  {
    english: 'to close, to shut',
    infinity: 'cerrar',
    present1: 'cierro',
    present3: 'cierra',
    present1s: 'cerramos',
    present3s: 'cierran',
  },
  {
    english: 'to understand',
    infinity: 'entender',
    present1: 'entiendo',
    present3: 'entiende',
    present1s: 'entendemos',
    present3s: 'entienden',
  },
  {
    english: 'to find, to meet, to encounter',
    infinity: 'encontrar',
    present1: 'encuentro',
    present3: 'encuentra',
    present1s: 'encontramos',
    present3s: 'encuentran',
  },
  {
    english: 'to remember',
    infinity: 'recordar',
    present1: 'recuerdo',
    present3: 'recuerda',
    present1s: 'recordamos',
    present3s: 'recuerdan',
  },
  {
    english: 'to count, to recount, to tell (a story)',
    infinity: 'contar',
    present1: 'cuento',
    present3: 'cuenta',
    present1s: 'contamos',
    present3s: 'cuentan',
  },
  {
    english: 'to play (a game)',
    infinity: 'jugar',
    past1: 'jugué',
    present1: 'juego',
    present3: 'juega',
    present1s: 'jugamos',
    present3s: 'juegan',
  },
  {
    english: 'to have',
    infinity: 'tener',
    past1: 'tuve',
    past3: 'tuvo',
    past1s: 'tuvimos',
    past3s: 'tuvieron',
    present1: 'tengo',
    present1s: 'tenemos',
    present3: 'tiene',
    present3s: 'tienen',
  },
  {
    english: 'to be(e)',
    infinity: 'estar',
    past1: 'estuve',
    past3: 'estuvo',
    past1s: 'estuvimos',
    past3s: 'estuvieron',
    present1: 'estoy',
    present1s: 'estamos',
    present3: 'estás',
    present3s: 'están'
  },
  {
    english: 'to walk',
    infinity: 'andar',
    past1: 'anduve',
    past3: 'anduvo',
    past1s: 'anduvimos',
    past3s: 'anduvieron',
  },
  {
    english: 'to put',
    infinity: 'poner',
    past1: 'puse',
    past3: 'puso',
    past1s: 'pusimos',
    past3s: 'pusieron',
    present1: 'pongo',
    present1s: 'ponemos',
    present3: 'pone',
    present3s: 'ponen',
    have: "puesto",
  },
  {
    english: 'to be able',
    infinity: 'poder',
    past1: 'pude',
    past3: 'pudo',
    past1s: 'pudimos',
    past3s: 'pudieron',
    present1: 'puedo',
    present1s: 'podemos',
    present3: 'puede',
    present3s: 'pueden'
  },
  {
    english: 'to know',
    infinity: 'saber',
    past1: 'supe',
    past3: 'supo',
    past1s: 'supimos',
    past3s: 'supieron',
    present1: 'sé',
    present1s: 'sabemos',
    present3: 'sabe',
    present3s: 'saben'
  },
  {
    english: 'to come',
    infinity: 'venir',
    past1: 'vine',
    past3: 'vino',
    past1s: 'vinimos',
    past3s: 'vinieron',
    present1: 'vengo',
    present1s: 'venimos',
    present3: 'viene',
    present3s: 'vienen'
  },
  {
    english: 'to do',
    infinity: 'hacer',
    past1: 'hice',
    past3: 'hizo',
    past1s: 'hicimos',
    past3s: 'hicieron',
    present1: 'hago',
    present1s: 'hacemos',
    present3: 'hace',
    present3s: 'hacen',
    have: "hecho",
  },
  {
    english: 'to want',
    infinity: 'querer',
    past1: 'quise',
    past3: 'quiso',
    past1s: 'quisimos',
    past3s: 'quisieron',
    present1: 'quiero',
    present1s: 'queremos',
    present3: 'quiere',
    present3s: 'quieren'
  },
  {
    english: 'to say',
    infinity: 'decir',
    past1: 'dije',
    past3: 'dijo',
    past1s: 'dijimos',
    past3s: 'dijieron',
    present1: 'digo',
    present1s: 'decimos',
    present3: 'dice',
    present3s: 'dicen',
    have: "dicho",
  },
  {
    english: 'to bring',
    infinity: 'traer',
    past1: 'traje',
    past3: 'trajo',
    past1s: 'trajimos',
    past3s: 'trajieron',
    present1: 'traigo',
    present1s: 'tracemos',
    present3: 'trae',
    present3s: 'traen',
    have: "traído",
  },
  {
    english: 'to go out',
    infinity: 'salir',
    past1: 'salí',
    past3: 'salió',
    past1s: 'salimos',
    past3s: 'salieron',
    present1: 'salgo',
    present1s: 'salimos',
    present3: 'sale',
    present3s: 'salen'
  },
  {
    english: 'to see',
    infinity: 'ver',
    past1: 'ví',
    past3: 'vió',
    past1s: 'vimos',
    past3s: 'vieron',
    present1: 'veo',
    present1s: 'vemos',
    present3: 've',
    present3s: 'ven',
    have: "visto"
  },
  {
    english: 'to hear',
    infinity: 'oír',
    past1: 'oí',
    past3: 'oyó',
    past1s: 'oímos',
    past3s: 'oyeron',
    present1: 'oigo',
    present1s: 'oímos',
    present3: 'oye',
    present3s: 'oyen',
    have: "oído",
  },
  {
    english: 'to fall',
    infinity: 'caer',
    past1: 'caí',
    past3: 'cayó',
    past1s: 'caímos',
    past3s: 'cayeron',
    present1: 'caigo',
    present1s: 'caemos',
    present3: 'cae',
    present3s: 'caen',
    have: "caído",
  },
  {
    english: 'to give',
    infinity: 'dar',
    past1: 'dí',
    past3: 'dió',
    past1s: 'dimos',
    past3s: 'dieron',
    present1: 'doy',
    present3: 'da',
    present1s: 'damos',
    present3s: 'dan'
  },
  {
    english: 'to go',
    infinity: 'ir',
    past1: 'fuí',
    past3: 'fué',
    past1s: 'fuimos',
    past3s: 'fueron',
    present1: 'voy',
    present3: 'va',
    present1s: 'vamos',
    present3s: 'van'
  },
  {
    english: 'to be(s)',
    infinity: 'ser',
    past1: 'fuí',
    past3: 'fué',
    past1s: 'fuimos',
    past3s: 'fueron',
    present1: 'soy',
    present3: 'es',
    present1s: 'somos',
    present3s: 'son'
  },
  {
    english: 'to dance',
    infinity: 'bailar',
  },
  {
    english: 'to kiss',
    infinity: 'besar',
  },
  {
    english: 'to take care of',
    infinity: 'cuidar',
  },
  {
    english: 'to hate',
    infinity: 'odiar',
  },
  {
    english: 'to surprise',
    infinity: 'sorprender',
  },
  {
    english: 'to punish',
    infinity: 'castigar',
  },
  {
    english: 'to criticize',
    infinity: 'criticar',
  },
  {
    english: 'to take(someone or something somplave)',
    infinity: 'llevar',
  },
  {
    english: 'to doubt',
    infinity: 'dudar',
  },
  {
    english: 'to arrange',
    infinity: 'arreglar',
  },
  {
    english: 'to leave(something)',
    infinity: 'dejar',
  },
  {
    english: 'to send',
    infinity: 'mandar',
  },
  {
    english: 'to explain',
    infinity: 'explicar',
  },
  {
    english: 'to deliver',
    infinity: 'entregar',
  },
  {
    english: 'to rest',
    infinity: 'descansar',
  },
  {
    english: 'to rent',
    infinity: 'alquilar',
  },
  {
    english: 'to return',
    infinity: 'regresar',
  },
  {
    english: 'to drive (a car)',
    infinity: 'manejar',
  },
  {
    english: 'to expose',
    infinity: 'exponer',
  },
  {
    english: 'to impose',
    infinity: 'imponer',
  },
  {
    english: 'to oppose',
    infinity: 'oponer',
  },
  {
    english: 'to propose',
    infinity: 'proponer',
  },
  {
    english: 'to suppose',
    infinity: 'suponer',
  },
  {
    english: 'to compose',
    infinity: 'componer',
  },
  {
    english: 'to arrange / dispose',
    infinity: 'disponer',
  },
  {
    english: 'to decompose / break down',
    infinity: 'descomponer',
  },
  {
    english: 'to abstain',
    infinity: 'abstener',
  },
  {
    english: 'to contain',
    infinity: 'contener',
  },
  {
    english: 'to detain / stop',
    infinity: 'detener',
  },
  {
    english: 'to retain',
    infinity: 'retener',
  },
  {
    english: 'to sustain / support',
    infinity: 'sostener',
  },
  {
    english: 'to obtain / get',
    infinity: 'obtener',
  },
  {
    english: 'to entertain',
    infinity: 'entretener',
  },
  {
    english: 'to maintain / keep',
    infinity: 'mantener',
  },
  {
    english: 'to attract',
    infinity: 'atraer',
  },
  {
    english: 'to contract',
    infinity: 'contraer',
  },
  {
    english: 'to distract',
    infinity: 'distraer',
  },
  {
    english: 'to extract',
    infinity: 'extraer',
  },
  {
    english: 'to subtract',
    infinity: 'substraer',
  },
  {
    english: 'to translate',
    infinity: 'traducir',
    present1: 'traduzco',
    past1: 'traduje',
    past3: 'tradujo',
    past1s: 'tradujimos',
    past3s: 'tradujieron'
  },
  {
    english: 'to produce',
    infinity: 'producir',
  },
  {
    english: 'to reduce',
    infinity: 'reducir',
  },
  {
    english: 'to reproduce',
    infinity: 'reproducir',
  },
  {
    english: 'to fit(not clothes), to have room for',
    infinity: 'caber',
    present1: 'quepo',
    past1: 'cupe',
    past3: 'cupo',
    past1s: 'cupimos',
    past3s: 'cupieron',
  },
  {
    english: 'to estalish',
    infinity: 'establecer'
  },
  {
    english: 'to know / be acquainted with',
    infinity: 'conocer',
  },
  {
    english: 'to recognize',
    infinity: 'reconocer',
  },
  {
    english: 'to grow',
    infinity: 'crecer',
  },
  {
    english: 'to disappear',
    infinity: 'desaparecer',
  },
  {
    english: 'to obey',
    infinity: 'obedecer',
  },
  {
    english: 'to disobey',
    infinity: 'desobedecer',
  },
  {
    english: 'to deserve',
    infinity: 'merecer',
  },
  {
    english: 'to be born',
    infinity: 'nacer',
  },
  {
    english: 'to offer',
    infinity: 'ofrecer',
  },
  {
    english: 'to seem / appear',
    infinity: 'parecer',
  },
  {
    english: 'to sympathize / feel compassion',
    infinity: 'compadecer',
  },
  {
    english: 'to like(g)',
    infinity: 'gustar'
  },
  {
    english: 'to like(e)',
    infinity: 'encantar'
  },
  {
    english: 'to have dinner',
    infinity: 'cenar'
  }

]

export default spanishVerbs;
