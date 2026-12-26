import type { Plugin } from "@docusaurus/types";
import type { LoadedContent } from "@docusaurus/plugin-content-docs";
import type { Difficulty, Platform, Problem } from "../src/types/problem";

const PLATFORMS: Platform[] = ["LeetCode", "Codewars"];
const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];

// 和 DifficultyBadge 使用相同的 kyu 對應
function kyuToDifficulty(kyu: number): Difficulty {
  if (kyu >= 5) return "Easy";
  if (kyu >= 3) return "Medium";
  return "Hard";
}

/** 從 docs 的 front matter 產生題目清單，給首頁使用 */
export default function problemListPlugin(): Plugin {
  return {
    name: "problem-list",
    async allContentLoaded({ allContent, actions }) {
      const docsContent = allContent["docusaurus-plugin-content-docs"]
        ?.default as LoadedContent | undefined;
      const docs = docsContent?.loadedVersions[0]?.docs ?? [];
      const problems: Problem[] = [];

      for (const doc of docs) {
        const platform = PLATFORMS.find((p) => doc.id.startsWith(`${p}/`));
        if (!platform || doc.draft || doc.unlisted) continue;

        const labels = doc.tags.map((tag) => tag.label);
        const kyuLabel = labels.find((label) => /^[1-8] kyu$/.test(label));
        const difficulty = kyuLabel
          ? kyuToDifficulty(parseInt(kyuLabel, 10))
          : DIFFICULTIES.find((d) => labels.includes(d));
        const hidden = [platform, kyuLabel, difficulty];

        problems.push({
          title: doc.title,
          permalink: doc.permalink,
          platform,
          difficulty: difficulty ?? null,
          difficultyLabel: kyuLabel ?? difficulty ?? null,
          topics: doc.tags
            .filter((tag) => !hidden.includes(tag.label))
            .map(({ label, permalink }) => ({ label, permalink })),
        });
      }

      // LeetCode 在前並依題號排序，Codewars 依名稱排序
      problems.sort(
        (a, b) =>
          PLATFORMS.indexOf(a.platform) - PLATFORMS.indexOf(b.platform) ||
          a.title.localeCompare(b.title, "en", { numeric: true }),
      );

      actions.setGlobalData({ problems });
    },
  };
}
