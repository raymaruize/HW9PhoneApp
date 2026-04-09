import { POEMS, type PoemRecord } from '../data/poems';
import type { ContextProfile, MatchInformation, MatchResult } from '../types/models';

const CHINA_MARKERS = ['北京', '上海', '广州', '深圳', '杭州', '南京', '成都', '西安', '武汉', '苏州', 'china', '中国'];

function normalize(text: string): string {
  return text.trim().toLowerCase();
}

function matchTag(value: string, tags: string[]): boolean {
  const normalizedValue = normalize(value);
  return tags.some((tag) => normalizedValue.includes(normalize(tag)) || normalize(tag).includes(normalizedValue));
}

function deriveMatchInformation(location: string, environment: string): MatchInformation {
  const normalizedLocation = normalize(location);
  const normalizedEnv = normalize(environment);
  const isChina = CHINA_MARKERS.some((m) => normalizedLocation.includes(m));

  const geo_mode = isChina ? 'china_region' : 'global_landscape';
  const nearby_regions = isChina ? ['华东', '华北', '华南', '西南', '西北'] : [];

  const landscapes: string[] = [];
  if (normalizedEnv.includes('山') || normalizedEnv.includes('mountain')) landscapes.push('mountain');
  if (normalizedEnv.includes('海') || normalizedEnv.includes('coast') || normalizedEnv.includes('ocean')) landscapes.push('sea');
  if (normalizedEnv.includes('江') || normalizedEnv.includes('河') || normalizedEnv.includes('river')) landscapes.push('river');
  if (normalizedEnv.includes('雪') || normalizedEnv.includes('snow')) landscapes.push('snow');
  if (normalizedEnv.includes('雨') || normalizedEnv.includes('rain')) landscapes.push('rain');
  if (normalizedEnv.includes('城') || normalizedEnv.includes('city')) landscapes.push('city');

  return {
    geo_mode,
    nearby_regions,
    landscapes,
    popularity_weight: 0.2,
  };
}

function scorePoem(poem: PoemRecord, context: ContextProfile, info: MatchInformation): number {
  let score = 0;

  if (matchTag(context.emotion_text, poem.tags.moods)) score += 3;
  if (matchTag(context.weather, poem.tags.weather)) score += 2;
  if (matchTag(context.season, poem.tags.seasons)) score += 2;
  if (matchTag(context.time_of_day, poem.tags.times)) score += 2;
  if (matchTag(context.environment_style, poem.tags.environments)) score += 2;

  if (info.geo_mode === 'china_region') {
    if (poem.tags.regions.some((r) => info.nearby_regions.includes(r))) {
      score += 1.5;
    }
  } else if (info.landscapes.length > 0 && poem.tags.landscapes.some((l) => info.landscapes.includes(l))) {
    score += 1.5;
  }

  score += poem.popularity_score * info.popularity_weight;

  return score;
}

export function getLocalRecommendation(context: ContextProfile): MatchResult {
  const info = deriveMatchInformation(context.city_or_location, context.environment_style);
  const fallbackPoem = POEMS[0];
  if (!fallbackPoem) {
    throw new Error('No poem data available for local matching.');
  }

  const ranked = POEMS
    .map((poem) => ({ poem, score: scorePoem(poem, context, info) }))
    .sort((a, b) => b.score - a.score);

  const best = ranked[0]?.poem ?? fallbackPoem;
  const second = ranked[1]?.poem;
  const third = ranked[2]?.poem;
  const topScore = ranked[0]?.score ?? 0;

  const confidence = Math.max(0.25, Math.min(0.99, topScore / 11));

  return {
    line_text: best.line_text,
    title: best.title,
    author: best.author,
    dynasty: best.dynasty,
    match_reason: `Matched by emotion (${context.emotion_text}), weather (${context.weather}), season (${context.season}), time (${context.time_of_day}), environment (${context.environment_style}), and location (${context.city_or_location}).`,
    modern_explanation: 'This line is chosen because its imagery and emotional tone align with your current context, with popularity used only as a tie-break preference.',
    confidence,
    popularity_score: best.popularity_score,
    alternatives: [second, third]
      .filter((item): item is PoemRecord => Boolean(item))
      .map((item) => `${item.line_text} —— ${item.title}·${item.author}`),
  };
}