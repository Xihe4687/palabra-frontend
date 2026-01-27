import type { Common } from "@/constants/common";
import type { SpanishAdjective } from "@/constants/spanish/adjective";
import type { SpanishAdverbData } from "@/constants/spanish/adverb";
import type { SpanishNoun } from "@/constants/spanish/nouns";
import type { SpanishPrepositionData } from "@/constants/spanish/preposition";
import type { SpanishVerb } from "@/constants/spanish/verb";
import axios from "axios";

const webApi = axios.create({
  timeout: 3000,
  baseURL: 'http://localhost:4000/'
})

function handleApiError(error: unknown): never {
  if (axios.isAxiosError(error)) {
    if (error.response?.data.Errors) {
      throw error.response?.data.Errors;
    }
    else if (error.response?.data.detail) {
      throw error.response?.data.detail;
    } else {
      throw error.message;
    }
  } else {
    throw error;
  }
}
// #region Spanish Noun Api
export const SpanishNounApi = {
  getSpanishNoun: async (id: number) => {
    try {
      const url = `api/spanish/nouns/${id}`;
      const res = await webApi.get(url);
      const noun = res.data as SpanishNoun;
      return noun;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getSpanishNouns: async () => {
    try {
      const url = `api/spanish/nouns`;
      const res = await webApi.get(url);
      const noun = res.data as SpanishNoun[];
      return noun;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getRandomSpanishNouns: async (limit?: number) => {
    try {
      const url = `api/spanish/nouns/random?limit=${limit ?? 10}`;
      const res = await webApi.get(url);
      const randomNouns = res.data as SpanishNoun[];
      return randomNouns;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  putSpanishNoun: async (item: SpanishNoun) => {
    try {
      const url = `api/spanish/nouns/${item.id}`;
      const res = await webApi.put(url, item);
      const noun = res.data as SpanishNoun;
      return noun;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },

  postSpanishNoun: async (item: SpanishNoun) => {
    try {
      const url = `api/spanish/nouns`;
      const res = await webApi.post(url, item);
      const noun = res.data as SpanishNoun;
      return noun;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  }

}
// #endregion

// #region Spanish Adjective Api
export const SpanishAdjApi = {
  getSpanishAdjs: async () => {
    try {
      const url = 'api/spanish/adjectives';
      const res = await webApi.get(url);
      const adjs = res.data as SpanishAdjective[];
      return adjs;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getSpanishAdj: async (id: number) => {
    try {
      const url = `api/spanish/adjectives/${id}`;
      const res = await webApi.get(url);
      const adj = res.data as SpanishAdjective;
      return adj;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getRandomSpanishAdjs: async (limit?: number) => {
    try {
      const url = `api/spanish/adjectives/random?limit=${limit ?? 10}`;
      const res = await webApi.get(url);
      const adj = res.data as SpanishAdjective[];
      return adj;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  putSpanishAdj: async (item: SpanishAdjective) => {
    try {
      const url = `api/spanish/adjectives/${item.id}`;
      const res = await webApi.put(url, item);
      const adj = res.data as SpanishAdjective;
      return adj;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  postSpanishAdj: async (item: SpanishAdjective) => {
    try {
      const url = `api/spanish/adjectives`;
      const res = await webApi.post(url, item);
      const adj = res.data as SpanishAdjective;
      return adj;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  }
}
// #endregion

// #region Spanish Verb Api
export const SpanishVerbApi = {
  getSpanishVerbs: async () => {
    try {
      const url = 'api/spanish/verbs';
      const res = await webApi.get(url);
      const verbs = res.data as (SpanishVerb & Common)[];
      return verbs;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getSpanishVerb: async (id: number) => {
    try {
      const url = `api/spanish/verbs/${id}`;
      const res = await webApi.get(url);
      const verb = res.data as (SpanishVerb & Common);
      return verb;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getRandomSpanishVerb: async (limit?: number) => {
    try {
      const url = `api/spanish/verbs/random?limit=${limit ?? 10}`;
      const res = await webApi.get(url);
      const verbs = res.data as (SpanishVerb & Common)[];
      return verbs;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  putSpanishVerb: async (item: SpanishVerb & Common) => {
    try {
      const url = `api/spanish/verbs/${item.id}`;
      const res = await webApi.put(url, item);
      const verb = res.data as (SpanishVerb & Common);
      return verb;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  postSpanishVerb: async (item: SpanishVerb & Common) => {
    try {
      const url = `api/spanish/verbs`;
      const res = await webApi.post(url, item);
      const verb = res.data as (SpanishVerb & Common);
      return verb;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  }
}
// #endregion

// #region Spanish Adverb Api
export const SpanishAdverbApi = {
  getSpanishAdvs: async () => {
    try {
      const url = 'api/spanish/adverbs';
      const res = await webApi.get(url);
      const advs = res.data as SpanishAdverbData[];
      return advs;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getSpanishAdv: async (id: number) => {
    try {
      const url = `api/spanish/adverbs/${id}`;
      const res = await webApi.get(url);
      const adv = res.data as SpanishAdverbData;
      return adv;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getRandomSpanishAdv: async (limit?: number) => {
    try {
      const url = `api/spanish/adverbs/random?limit=${limit ?? 10}`;
      const res = await webApi.get(url);
      const advs = res.data as SpanishAdverbData[];
      return advs;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  putSpanishAdverb: async (item: SpanishAdverbData) => {
    try {
      const url = `api/spanish/adverbs/${item.id}`;
      const res = await webApi.put(url, item);
      const adv = res.data as SpanishAdverbData;
      return adv;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  postSpanishAdverb: async (item: SpanishAdverbData) => {
    try {
      const url = `api/spanish/adverbs`;
      const res = await webApi.post(url, item);
      const adv = res.data as SpanishAdverbData;
      return adv;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  }
}
// #endregion
// #region Spanish Preposition Api
export const SpanishPrepApi = {
  getSpanishPreps: async () => {
    try {
      const url = 'api/spanish/prepositions';
      const res = await webApi.get(url);
      const preps = res.data as SpanishPrepositionData[];
      return preps;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getSpanishPrep: async (id: number) => {
    try {
      const url = `api/spanish/prepositions/${id}`;
      const res = await webApi.get(url);
      const prep = res.data as SpanishPrepositionData;
      return prep;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  getRandomSpanishPrep: async (limit?: number) => {
    try {
      const url = `api/spanish/prepositions/random?limit=${limit ?? 10}`;
      const res = await webApi.get(url);
      const preps = res.data as SpanishPrepositionData[];
      return preps;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  putSpanishPrep: async (item: SpanishPrepositionData) => {
    try {
      const url = `api/spanish/prepositions/${item.id}`;
      const res = await webApi.put(url, item);
      const prep = res.data as SpanishPrepositionData;
      return prep;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  },
  postSpanishPrep: async (item: SpanishPrepositionData) => {
    try {
      const url = `api/spanish/prepositions`;
      const res = await webApi.post(url, item);
      const prep = res.data as SpanishPrepositionData;
      return prep;
    } catch (error) {
      console.error(error);
      handleApiError(error);
    }
  }
}
// #endregion
