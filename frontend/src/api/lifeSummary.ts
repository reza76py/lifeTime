import { api } from "./client";
import type { Level1Result } from "./level1";

export type LifeSummaryResponse = {
  level1: Level1Result;
  maintenance_years: number;
  adjusted: Level1Result;
};

export const fetchLifeSummary = async (userId: number) => {
  const res = await api.get<LifeSummaryResponse>(`life-summary/${userId}/`);
  return res.data;
};
