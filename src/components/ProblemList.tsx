import { useState, type ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { usePluginData } from "@docusaurus/useGlobalData";
import type { Difficulty, Platform, Problem } from "../types/problem";
import styles from "../css/index.module.css";

const PLATFORMS: Platform[] = ["LeetCode", "Codewars"];
const DIFFICULTIES: Difficulty[] = ["Easy", "Medium", "Hard"];
const BADGE_CLASS: Record<Difficulty, string> = {
  Easy: "badge--success",
  Medium: "badge--warning",
  Hard: "badge--danger",
};

interface FilterProps<T extends string> {
  label: string;
  options: T[];
  value: T | null;
  onChange: (value: T | null) => void;
  count: (option: T | null) => number;
}

function Filter<T extends string>({
  label,
  options,
  value,
  onChange,
  count,
}: FilterProps<T>): ReactNode {
  return (
    <div className="button-group" role="group" aria-label={label}>
      {[null, ...options].map((option) => (
        <button
          key={option ?? "all"}
          type="button"
          aria-pressed={value === option}
          className={clsx(
            "button button--sm",
            value === option ? "button--primary" : "button--outline button--primary",
          )}
          onClick={() => onChange(option)}
        >
          {option ?? "全部"} ({count(option)})
        </button>
      ))}
    </div>
  );
}

export function ProblemList(): ReactNode {
  const { problems } = usePluginData("problem-list") as { problems: Problem[] };
  const [platform, setPlatform] = useState<Platform | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);

  const filterProblems = (p: Platform | null, d: Difficulty | null) =>
    problems.filter(
      (problem) =>
        (!p || problem.platform === p) &&
        (!d || problem.difficulty === d),
    );
  const visible = filterProblems(platform, difficulty);

  return (
    <section className="container padding-vert--lg">
      <div className={styles.filters}>
        <Filter<Platform>
          label="平台"
          options={PLATFORMS}
          value={platform}
          onChange={setPlatform}
          count={(option) => filterProblems(option, difficulty).length}
        />
        <Filter<Difficulty>
          label="難度"
          options={DIFFICULTIES}
          value={difficulty}
          onChange={setDifficulty}
          count={(option) => filterProblems(platform, option).length}
        />
      </div>

      {visible.length === 0 ? (
        <p className="text--center">找不到符合的題目</p>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.problemTable}>
            <thead>
              <tr>
                <th>題目</th>
                <th>平台</th>
                <th>難度</th>
                <th>標籤</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((problem) => (
                <tr key={problem.permalink}>
                  <td>
                    <Link to={problem.permalink}>{problem.title}</Link>
                  </td>
                  <td>{problem.platform}</td>
                  <td>
                    {problem.difficulty && (
                      <span
                        className={clsx("badge", BADGE_CLASS[problem.difficulty])}
                      >
                        {problem.difficultyLabel}
                      </span>
                    )}
                  </td>
                  <td>
                    <div className={styles.topics}>
                      {problem.topics.map((topic) => (
                        <Link key={topic.permalink} to={topic.permalink}>
                          {topic.label}
                        </Link>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
