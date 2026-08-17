export type ChangeRisk = "low" | "medium" | "high";

export function classifyChangeRisk(dependencyCount: number): ChangeRisk {
  if (dependencyCount >= 6) return "high";
  if (dependencyCount >= 3) return "medium";
  return "low";
}
