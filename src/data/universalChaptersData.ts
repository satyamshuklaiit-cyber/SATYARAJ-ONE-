import { UniversalChapter } from '@/types/universalChapter';
import {
  CBSE_CLASS12_PHYSICS_CH1,
  UPSC_POLITY_FR_CHAPTER,
} from '@/data/universalPhysicsPolity';
import {
  SSC_QUANT_PERCENT_CHAPTER,
  NEET_BIO_HUMAN_REPRO_CHAPTER,
} from '@/data/universalSscNeet';

export const PRELOADED_UNIVERSAL_CHAPTERS: UniversalChapter[] = [
  CBSE_CLASS12_PHYSICS_CH1,
  UPSC_POLITY_FR_CHAPTER,
  SSC_QUANT_PERCENT_CHAPTER,
  NEET_BIO_HUMAN_REPRO_CHAPTER,
];

export function findPreloadedChapter(id?: string): UniversalChapter | undefined {
  if (!id) return undefined;
  return PRELOADED_UNIVERSAL_CHAPTERS.find((ch) => ch.id === id);
}
