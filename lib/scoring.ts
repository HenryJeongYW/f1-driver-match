import { DRIVERS, type Driver } from "@/data/drivers";
import type { DimensionWeights } from "@/data/questions";

export interface MatchResult {
  driver: Driver;
  score: number;
  percentage: number;
}

function cosineSimilarity(a: number[], b: number[]): number {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
  const magB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
  if (magA === 0 || magB === 0) return 0;
  return dot / (magA * magB);
}

export function calculateMatches(userVector: DimensionWeights): MatchResult[] {
  const candidates = DRIVERS.filter((d) => !d.isReserve);

  const results = candidates.map((driver) => {
    const similarity = cosineSimilarity(
      Array.from(userVector),
      Array.from(driver.profile)
    );
    return {
      driver,
      score: similarity,
      percentage: Math.min(99, Math.max(60, Math.round(similarity * 100))),
    };
  });

  return results.sort((a, b) => b.score - a.score);
}

export function encodeResults(matches: MatchResult[]): string {
  const top3 = matches.slice(0, 3);
  const params = new URLSearchParams({
    pct: String(top3[0].percentage),
    r2: top3[1]?.driver.id ?? "",
    r2p: String(top3[1]?.percentage ?? 0),
    r3: top3[2]?.driver.id ?? "",
    r3p: String(top3[2]?.percentage ?? 0),
  });
  return params.toString();
}
