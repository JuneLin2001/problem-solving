export type Platform = "LeetCode" | "Codewars";
export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Problem {
  title: string;
  permalink: string;
  platform: Platform;
  difficulty: Difficulty | null;
  /** 顯示用的難度，Codewars 會是 "5 kyu" 這種格式 */
  difficultyLabel: string | null;
  topics: { label: string; permalink: string }[];
}
