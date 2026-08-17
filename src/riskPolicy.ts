export type ChangeRisk = "low" | "medium" | "high";

export const HIGH_RISK_DEPENDENCY_THRESHOLD = 6;

export function classifyChangeRisk(dependencyCount: number): ChangeRisk {
  if (dependencyCount >= HIGH_RISK_DEPENDENCY_THRESHOLD) return "high";
  if (dependencyCount >= 3) return "medium";
  return "low";
}
